"""Check that the collection is tidy. Needs Python 3.9 or newer and nothing else.

    python scripts/check.py          links between files, skills, README and SOURCES
    python scripts/check.py --web    also test every outside link
"""
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOPICS = {"coding", "design", "video", "3d", "documents", "planning", "ai"}
LINK = re.compile(r"\[[^\]]*\]\(<?([^)\s>]+)>?\)")
problems = []


def text_of(path):
    return path.read_text(encoding="utf-8")


def without_code(text):
    text = re.sub(r"^(```|~~~).*?^\1", "", text, flags=re.M | re.S)
    return re.sub(r"`[^`\n]*`", "", text)


def anchors(path):
    """The #heading links GitHub creates for a page."""
    found = set()
    in_code = False
    for line in text_of(path).splitlines():
        if line.startswith("```"):
            in_code = not in_code
        match = None if in_code else re.match(r"#{1,6}\s+(.*)", line)
        if match:
            title = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", match[1]).strip().lower()
            slug = re.sub(r"[^\w\- ]", "", title).replace(" ", "-")
            name, n = slug, 0
            while name in found:
                n += 1
                name = f"{slug}-{n}"
            found.add(name)
    return found


def own_pages():
    """Every Markdown page except copied skills and license texts."""
    for path in sorted(ROOT.rglob("*.md")):
        if path.relative_to(ROOT).parts[0] not in {"skills", "licenses", ".git"}:
            yield path


def check_links():
    web = {}
    for page in own_pages():
        name = page.relative_to(ROOT).as_posix()
        body = text_of(page)
        if "[[" in without_code(body):
            problems.append(f"{name}: has a [[wikilink]], use a normal link")
        # Links whose text is code, such as [`name`](path), must still be found.
        for target in LINK.findall(re.sub(r"^(```|~~~).*?^\1", "", body, flags=re.M | re.S)):
            if target.startswith(("http://", "https://")):
                web.setdefault(target, name)
                continue
            file, _, anchor = target.partition("#")
            path = (page.parent / urllib.parse.unquote(file)).resolve() if file else page
            if not path.exists():
                problems.append(f"{name}: broken link to {target}")
            elif anchor and path.suffix == ".md" and anchor not in anchors(path):
                problems.append(f"{name}: no heading #{anchor} in {path.name}")
    return web


def check_skills():
    readme, sources = text_of(ROOT / "README.md"), text_of(ROOT / "SOURCES.md")
    seen = {}
    for folder in sorted(p for p in (ROOT / "skills").glob("*/*") if p.is_dir()):
        where = folder.relative_to(ROOT).as_posix()
        skill = folder / "SKILL.md"
        if folder.parent.name not in TOPICS:
            problems.append(f"{where}: unknown topic")
        if not skill.exists():
            problems.append(f"{where}: no SKILL.md")
            continue
        header = re.match(r"---\r?\n(.*?)\r?\n---", text_of(skill), re.S)
        name = re.search(r"^name:\s*[\"']?([^\"'\r\n]+)", header[1], re.M) if header else None
        if not name or name[1].strip() != folder.name:
            problems.append(f"{where}: the name in SKILL.md doesn't match the folder")
        if not header or not re.search(r"^description:", header[1], re.M):
            problems.append(f"{where}: no description")
        if folder.name in seen:
            problems.append(f"{where}: same name as {seen[folder.name]}")
        seen[folder.name] = where
        if f"({where}/SKILL.md)" not in readme:
            problems.append(f"{where}: not in README.md")
        if f"({where}/" not in sources:
            problems.append(f"{where}: not in SOURCES.md")
    return len(seen)


def check_listed():
    """Notes, prompts and guides that nobody can find from the README."""
    readme = text_of(ROOT / "README.md")
    for folder in ("prompts", "tools", "guides", "claude-code"):
        for page in sorted((ROOT / folder).glob("*.md")):
            where = page.relative_to(ROOT).as_posix()
            if f"({where}" not in readme:
                problems.append(f"{where}: not in README.md")


def try_link(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (link check)"})
    for attempt in (1, 2):
        try:
            with urllib.request.urlopen(request, timeout=15):
                return None
        except urllib.error.HTTPError as error:
            # Some sites refuse scripts. Only these answers mean the page is gone.
            return f"answers {error.code}" if error.code in (404, 410) else None
        except Exception as error:
            if attempt == 2:
                return f"can't be reached ({error})"


def main():
    web = check_links()
    skills = check_skills()
    check_listed()
    if "--web" in sys.argv:
        with ThreadPoolExecutor(12) as pool:
            for (url, page), trouble in zip(web.items(), pool.map(try_link, web)):
                if trouble:
                    problems.append(f"{page}: {url} {trouble}")
    for problem in problems:
        print("-", problem)
    tested = f", {len(web)} outside links" if "--web" in sys.argv else ""
    print(f"{skills} skills{tested}: {len(problems) or 'no'} problem{'s' * (len(problems) != 1)}")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
