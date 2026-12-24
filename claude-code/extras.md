# Claude Code extras

Settings, plugins and checks that only work in Claude Code. Checked on 24 December 2026.

## Plugins that update themselves

Some collections here are also Claude Code plugins. A plugin stays up to date, and a copied skill doesn't. Don't use both, or you'll have every skill twice.

Add the official marketplace first:

```powershell
claude plugin marketplace add anthropics/claude-plugins-official
```

Matt Pocock's skills, all 27:

```powershell
claude plugin install mattpocock-skills@claude-plugins-official
```

Superpowers, the full method:

```powershell
claude plugin install superpowers@claude-plugins-official
```

Before you install the `docx`, `pdf`, `pptx`, `xlsx` or `skill-creator` skills from this repo, check whether you already have them. The Claude desktop app comes with its own versions.

## Settings for your own skills

- **`disable-model-invocation: true`** makes a skill run only when you type its name. Use it for anything with consequences, such as publishing or deleting.
- **`context: fork`** runs a skill in its own subagent, so only the result comes back.
- **The description is cut off at 1,536 characters**, so put the main use first.
- **Install few skills.** All descriptions together get 1% of the context window. Past that, Claude Code drops the descriptions of the skills you use least, and Claude stops knowing when to use them.

## Built-in checks

- `/skill-doctor` shows what each skill costs and which ones you never use.
- `/doctor prompt-audit` finds outdated and contradictory lines in `CLAUDE.md`, `AGENTS.md` and your skills.
- `ultrathink` in a message asks for deeper thinking, once.

## Things to watch out for

- **The [`code-review`](../skills/coding/code-review/SKILL.md) skill replaces a built-in.** Once it's installed, `/code-review` runs Matt's version. The plugin doesn't do that: there it's `/mattpocock-skills:code-review`.
- **Some skills here can't be uploaded to claude.ai as they are.** It rejects any setting outside the open format, such as `disable-model-invocation` or `version`. Remove that line from the copy you upload.

## Block dangerous git commands

Matt's [`git-guardrails-claude-code`](https://github.com/mattpocock/skills/tree/main/skills/misc/git-guardrails-claude-code) adds a hook that blocks `git push`, `reset --hard`, `clean` and similar.

**It fails silently without `jq`.** Tested on Windows without `jq`: the script printed an error and let `git push --force` through. Install it first, then try a blocked command to check:

```powershell
winget install jqlang.jq
```
