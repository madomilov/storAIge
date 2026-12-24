# Superpowers

[obra/superpowers](https://github.com/obra/superpowers) is a complete development method made of 15 skills: design, plan, build with tests, review, finish. It works with Claude Code, Codex, Cursor and others. MIT license. Checked on 24 December 2026.

This repo has copies of two of its skills that work alone: [`verification-before-completion`](../skills/coding/verification-before-completion/SKILL.md) and [`receiving-code-review`](../skills/coding/receiving-code-review/SKILL.md). For the rest, install the whole thing from its own repo.

## When to choose it

Choose Superpowers if you want the agent to follow a full process by itself. Choose [Matt Pocock's skills](../guides/matt-pocock-workflow.md) if you'd rather start each step. Use one method per project, because they overlap and disagree.

## Things its page doesn't stress

- **It takes over small tasks too.** The entry skill applies if there's even a 1% chance that a skill is relevant, so a small change can trigger the full process.
- **Copying single skills breaks most of them.** They call each other as `superpowers:<name>`, which exists only when the whole set is installed.
- **The tone is deliberately forceful.** The [prompting guide](../guides/prompting.md#where-the-sources-disagree) covers when that helps.
- **It makes one small web request.** The optional browser view in `brainstorming` loads a logo from the author's site and sends the Superpowers version with it, not your prompts or project. Set `SUPERPOWERS_DISABLE_TELEMETRY=1` to stop it.
