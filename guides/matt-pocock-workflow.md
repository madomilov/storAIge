# How Matt Pocock's coding skills fit together

27 of the skills here come from [mattpocock/skills](https://github.com/mattpocock/skills). Each does one small thing, and many are meant to be used in order. Most run only when you type their name, so you stay in charge.

Not sure which one you need? [`ask-matt`](../skills/coding/ask-matt/SKILL.md) picks for you.

## From idea to finished work

```text
grill-with-docs  →  to-spec  →  to-tickets  →  implement (one ticket at a time)
                                               or implement-spec (all of them, in parallel)
                                            →  pr  →  retro
```

`implement` and `implement-spec` use `tdd` and `code-review` along the way. For a small change, go straight from `grill-with-docs` to `implement`.

Other ways in:

- **A bug:** `diagnosing-bugs`
- **A pile of incoming issues:** `triage`
- **Something too big for one session:** `wayfinder`

## Run the setup once per project

[`setup-matt-pocock-skills`](../skills/coding/setup-matt-pocock-skills/SKILL.md) records where your issues live, your labels and where docs go. The skills marked "setup" below expect it. Issues can be on GitHub or GitLab, or in plain files if you use neither.

## What to install together

These skills call others, so install both. The ones that aren't listed work by themselves.

| Skill | Also needs |
|---|---|
| `ask-matt` | The whole set, because it chooses between them |
| `grill-me` | `grilling` |
| `grill-with-docs` | `grilling`, `domain-modeling` |
| `to-spec`, `to-tickets` | setup |
| `implement` | `tdd`, `code-review` |
| `implement-spec` | setup, `tdd`, `code-review` |
| `tdd` | `codebase-design` |
| `code-review` | setup |
| `triage` | setup, `grilling`, `domain-modeling` |
| `wayfinder` | setup, `research`, `prototype`, `grilling`, `domain-modeling` |
| `improve-codebase-architecture` | `codebase-design`, `grilling`, `domain-modeling` |
| `retro` | `writing-for-agents` |

## Things to watch out for

- **`wait-what` asks for Simplified Technical English.** Anthropic's prompt advice says that style makes current models write worse. If you don't like the result, just ask for plain language instead.
- **Don't mix it with Superpowers in one project.** Both cover planning, tests, debugging and review, and their instructions differ. See the [Superpowers note](../tools/superpowers.md).

## Left out

Matt's repo has 12 more skills. Nine are unfinished. One is for Matt's courses, one is for a library of Matt's, and the last is a git safety hook that only works in Claude Code. That one is in the [Claude Code section](../claude-code/extras.md#block-dangerous-git-commands).
