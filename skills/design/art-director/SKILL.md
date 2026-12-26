---
name: art-director
description: Makes AI-built web pages look designed instead of generic, by writing a short design plan, building from it, then measuring the page in a real browser and fixing named faults. Use this whenever the user wants to build, redesign, restyle or clean up a website, landing page, dashboard or HTML page, or says a page looks ugly, generic, AI-made or "like slop", even if they don't mention design. Works with any model, and is most useful for ones with strong default habits such as Gemini 4 Neon.
compatibility: The checker needs Node 22+ and Chrome or Edge. Nothing to install.
metadata:
  version: "0.2"
---

# Art director

Models rarely lack the skill to build a good page. They lack a point of view, so every open choice falls back to the most common answer, and they rarely look at the result. This skill fixes those two things: decide first, then look.

Plan → build → check → fix. Go straight through without stopping for approval, unless the user asks to see the plan first.

## 1. Plan

If the project has a `DESIGN.md`, follow it and skip to step 2.

Otherwise write one next to the page, under 40 lines. If the user gave reference screenshots or links, look at them first and take their spacing, hierarchy and mood, not their layout, logo or words.

```markdown
# Design plan
Idea: one sentence. What makes this look like this product and no other.
Job: the one thing a visitor should do or understand.
Why: what gets better for the visitor, and how the page shows it. Only if it sells or explains something.
Colors: 4 to 6 hex codes, each with its use. One accent. Then one line: why these fit this product.
Fonts: two at most, with the 5 to 8 sizes you will use. Main text 16px or more.
Main visual: the one thing people will remember.
Avoid: the 3 most predictable choices for this kind of page.
```

- **Idea** comes from the product's real world: its objects, places, materials, the people using it. "Clean and modern" fits every product, so it decides nothing.
- **Main visual** gets most of the effort. Make it big, and visible on the first screen without scrolling, on a phone too. The rest supports it, but a page of thin boxes and small text is dull, not calm. Make it in code: a 3D object, an illustration, a shader, or a working piece of the product. For a tool or dashboard, it is usually the main chart or the task itself.
- **Why** is shown, not claimed. The same task before and after, or with and without the product, beats a list of features. Label a made-up example as an example. Tools and dashboards for people who already use them don't need this.
- **Colors** are written as hex codes, because the checker compares the page with them. Off-white with an orange or terracotta accent is what models pick when they haven't decided. If your reason would fit any other product, choose again.

**Fixing an existing page?** Keep its text, features and section order. Keep a real brand color or font. Plan around what's there and change what makes it generic.

## 2. Build

Use only the colors, fonts and sizes in the plan. If you need something new, add it to the plan first.

Open with what the visitor came for. A product page can have a big first screen. A tool, dashboard, article or docs page starts with its content.

Set main text at 16px or more. Keep 13px for small notes, such as captions and dates. It's the minimum, not the normal size.

Show each thing once. If the same list appears as a menu, a demo and a catalog, keep the most useful one or merge them.

Don't invent reviews, statistics, customer logos or menu items. If the page needs one, leave a visible placeholder and tell the user. Small facts count too: every number must come from the user or match what's on the page. A file labelled "28 lines" has to show 28 lines, or lose the label.

## 3. Check

If this skill is installed, the script is in its folder, at `scripts/check.mjs`. If you're reading this from a link, save the script to a temporary folder outside the project:

https://raw.githubusercontent.com/madomilov/storAIge/main/skills/design/art-director/scripts/check.mjs

It's one readable file with no dependencies. It opens the page in a separate, temporary browser profile, and writes only the screenshots. Read it before running it, as with any script from the web. Then:

```bash
node path/to/check.mjs path/to/page.html
```

It also takes a URL such as `http://localhost:3000`. It finds `DESIGN.md` next to the page (or use `--design path`), and saves screenshots to `art-director-shots/` beside the page.

It reports three groups:

- **Broken**: fix all of these.
- **Off plan**: use the planned color or font, or change the plan on purpose.
- **Looks generic**: habits, not mistakes. Fix them, or keep one because the plan gives a reason. Don't bend a good design just to reach zero. A beige background is always listed, even when it's in the plan, so that keeping it is a decision.

If the page has inputs, tabs or lists, check it again in its hardest state: the longest name, the biggest number, the most items. Pages usually look right with the example data and break with real data. A temporary copy with those values already filled in is enough.

Then open the screenshots, because counts can't see taste. Judge them as a strict designer who has never seen the code:

1. What do you see first, and is it the right thing?
2. Is anything cut off, overlapping, uneven, or almost lined up?
3. Could this sit on a different product's page unchanged? Which part?
4. Does the phone version look planned, or just squeezed?
5. Is the main visual big and on the first screen, or is it all small text in thin boxes?
6. If the page sells something, where does it show why you'd want it?
7. Is anything shown twice? Does every number match what's on the page?

If you can start a separate agent, give it only the screenshots and `DESIGN.md` and have it answer these. A fresh pair of eyes is harsher than the one that built the page.

If you can't run the script, say so. Take the screenshots another way, or give the user the page and ask for one from a computer and one from a phone. Don't report the page as checked until you've seen it.

## 4. Fix

Write up to 7 problems, worst first, each with its place and its exact fault: "the price is the same size as its label", not "improve hierarchy". A vague note gets you a different page, while a named fault gets you the same page, fixed.

Fix only those, then run the check again. Stop after two rounds. If the page still feels generic, the idea is the problem, so change the plan instead of polishing.

## 5. Report

In a few lines: the idea, what the check found and what you fixed, anything you kept on purpose and why, and anything you added that wasn't asked for.

---

Written from scratch, with ideas from Google's `gemini-frontend-design` (Apache-2.0), `unslop` by Damir Sokolovsky (CC BY 4.0), and X posts by MotionViz, wluha and DesignArena.
