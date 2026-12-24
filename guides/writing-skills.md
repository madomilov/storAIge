# How to write your own skills

A skill is a folder with a `SKILL.md` file in it. The agent always sees the skill's name and description, and reads the rest only when it needs it. That makes skills a cheap place for knowledge you use sometimes, and `AGENTS.md` or `CLAUDE.md` the place for what you need always.

Skills are an [open format](https://agentskills.io), so one skill works in many tools. Most of the advice here comes from Claude's documentation and Claude users, checked on 24 December 2026. The basics of the [prompting guide](prompting.md) apply too, and the settings that only Claude Code has are in [its own section](../claude-code/extras.md).

## Should it be a skill?

Yes, if:

- you've explained the same thing to an agent more than twice, or do it more than once a day
- it's knowledge the agent can't work out alone: your process, your standards, a tool's quirks

No, if:

- the agent already does it well without help. Try first, and only write a skill for what goes wrong.
- it applies to every task. Put it in `AGENTS.md` or `CLAUDE.md`.
- it must never be broken. Use something the agent can't skip, such as a permission setting or an automatic check.

## A starting point

Save this as `meeting-notes/SKILL.md` in the folder where your tool keeps its skills. For Claude Code that's `.claude/skills/` in a project, or `~/.claude/skills/` for all of them. The [installer's list](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) has the folder for other tools.

```markdown
---
name: meeting-notes
description: Turns raw meeting notes or a transcript into decisions and actions. Use when the user pastes meeting notes, shares a call transcript, or asks what was agreed.
---

Readers of these notes weren't in the meeting, and mostly want to know what they have to do.

Write three sections, in this order:

1. **Decisions**: what was agreed, and the reason if one was given.
2. **Actions**: who, what and by when.
3. **Open questions**: anything raised and not settled.

If an action has no owner or date, write "not agreed". People act on these notes, so a
guessed name causes real problems.

You're done when every commitment in the source appears in Actions.

## Gotchas

- Transcripts often get names wrong. Check them against the attendee list if there is one.
```

It's short, says who the reader is, gives a reason for its one firm rule, and says when the work is finished.

## The description matters most

The agent decides whether to open the skill from the description alone.

| Instead of | Try |
|---|---|
| Helps with documents | Fills in and merges PDF forms. Use when the user has a PDF to complete, combine or split. |
| A skill for code quality that first runs the linter, then checks types, then reviews | Reviews changed code for bugs. Use before opening a pull request, or when asked "is this ready?" |

- Put the main use first, because tools may cut long descriptions off.
- Include the words you'd really type.
- Leave the steps out. The agent may follow the summary and never open the file.
- If the skill doesn't trigger when it should, make the "use when" part more explicit. If it triggers too often, narrow it.

## The body

- **Write what the agent doesn't know.** For each sentence, ask whether it changes what the agent would do. If not, delete it.
- **Explain why.** Reasons cover cases you didn't think of.
- **Give goals and limits.** Number the steps only when the order matters.
- **Say when it's finished**, in a way that can be checked. "Every changed file reviewed" works better than "review the changes".
- **Add a Gotchas section**, and add a line each time the agent gets something wrong. The Claude Code team considers this the most valuable part of a skill.
- **Keep it under 500 lines.** Move detail that's only sometimes needed into separate files, and say when to read each one.
- **Include scripts** for anything that should work the same way every time.

```text
my-skill/
├── SKILL.md         the instructions
├── references/      detail, read when needed
├── scripts/         code to run
└── assets/          templates and other files to use
```

## Match the wording to the problem

Superpowers tested this and found that the wrong form can make things worse:

| What goes wrong without the skill | What to write |
|---|---|
| The agent knows the rule but skips it under pressure | A clear prohibition, plus answers to the excuses it makes |
| The result has the wrong shape | A description of the right result, part by part. Not a list of don'ts. |
| Something is always missing | A template with a required slot for it |
| It should only happen sometimes | A condition the agent can check: "if there's a spec, link to it" |

## Test it

1. **Try the task without the skill first**, in a new session. If the result is already fine, you don't need the skill.
2. **Try it with the skill**, using messy requests like the ones you really write.
3. **Try requests it should ignore**, especially ones that sound similar.
4. **Repeat.** One good run proves little. Superpowers suggests at least five.

If the results vary a lot, fix the wording before adding more of it. [`skill-creator`](../skills/ai/skill-creator/SKILL.md) can run these comparisons and tune the description for you. Tuning the description needs Claude Code.

## Ideas for skills

The Claude Code team found that its own skills fall into nine groups:

| Kind | For example |
|---|---|
| How to use a library or tool | Your internal API, with its known traps |
| Checking that the product works | Go through the signup flow and confirm each step |
| Getting and analysing data | Where the data lives, and the usual queries |
| Repeated team tasks | Weekly summary, creating tickets |
| Starting something from a template | New project, new migration |
| Code quality and review | A strict reviewer with your rules |
| Building and deploying | Watch a pull request until it's merged |
| Investigating problems | From an alert to a likely cause |
| Maintenance | Find unused resources and clean up safely |

They rate the second kind, checking that the product works, as worth a week of someone's time to get right.

## Make it work everywhere

- Use only the standard settings at the top of the file: `name`, `description`, `license`, `compatibility`, `metadata` and `allowed-tools`. Other tools may ignore anything else, and uploading to claude.ai fails if there is any.
- Give the folder the same name as the skill, in lowercase with hyphens.
- Describe what to do ("ask the user", "search the web") instead of naming one tool's own commands.
- Say what has to be installed, such as Python or FFmpeg.

## Sources

- [Skills in Claude Code](https://code.claude.com/docs/en/skills) (Anthropic)
- [skill-creator](../skills/ai/skill-creator/SKILL.md) (Anthropic)
- [writing-for-agents](../skills/ai/writing-for-agents/SKILL.md) and its [notes on skills](../skills/ai/writing-for-agents/SKILL-MECHANICS.md) (Matt Pocock)
- [writing-skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) (Superpowers)
- [How the Claude Code team uses skills](https://github.com/shanraisshan/claude-code-best-practice/blob/main/tips/claude-thariq-tips-17-mar-26.md) (Thariq)
