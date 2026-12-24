# Claude Code tips

All 84 tips from the "Tips and Tricks" section of [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) (commit `939bdaa`, MIT), shortened and reworded. The original links each tip to its source.

Most come from people who build Claude Code: Boris Cherny, who created it, and Thariq, Cat and Lydia from the team. Others come from Matt Pocock, Dex Horthy (HumanLayer) and the repo's author, Shayan Rais.

## Ten to start with

1. **Give Claude a way to check its own work**: a test, a build, a screenshot. In the repo's collected tips, Boris calls this probably the most important one, worth 2 to 3 times the quality.
2. **Start a new session for a new task.**
3. **Go back instead of correcting.** Press `Esc` twice (or use `/rewind`), return to before the mistake, and re-prompt with what you learned.
4. **Have Claude interview you** when the idea is still vague, then build from the resulting spec in a fresh session.
5. **Build in thin end-to-end slices**, not all of the database, then all of the API, then all of the UI.
6. **Paste the bug and say "fix".** Don't dictate how.
7. **Keep `CLAUDE.md` under 200 lines.**
8. **Anything you do more than once a day should be a skill.**
9. **Put hard rules in settings or hooks**, not in `CLAUDE.md`.
10. **Keep pull requests small.** Boris's median was 118 lines.

## Tips that have aged

Checked against the Claude Code docs on 24 December 2026.

| Tip | What the docs say now |
|---|---|
| Watch the context closely, and stay under 40% | Most current models have a 1M-token window and compact on their own, so running out is rare. Clearing between tasks still gives better and cheaper answers. |
| Say "use subagents" to apply more compute | Subagents help with parallel work, noisy output and independent review. Handing over the same task doesn't make the answer better. |
| Run `/less-permission-prompts` | It's now `/fewer-permission-prompts`. |
| Use auto mode instead of skipping permissions | Still right, and new terminal and VS Code sessions now start in auto mode. |
| Use `/sandbox` | Works on macOS, Linux and WSL2 only. On Windows, you need to run Claude Code inside WSL2. |
| Use commands for your workflows | Custom commands are now part of skills. Old command files still work. |
| Set the effort level for Opus 4.7 | Effort is still the control. The default Opus now runs at `medium`, and the docs suggest `high` or `xhigh` for tricky work. |
| Write `ultrathink` for harder thinking | Still works, for one message. "Think hard" and "be thorough" are ordinary words with little effect. |

## All 84

### Prompting (3)

- Challenge Claude: have it quiz you on the changes before opening a PR, or make it prove the change works by comparing your branch with main.
- After a mediocre fix, tell it to use everything it has learned so far, throw the fix away and build the elegant version.
- Paste the bug and say "fix". Don't micromanage how.

### Planning (7)

- Start in plan mode.
- Give a minimal spec, have Claude interview you with its question tool, then build in a new session.
- Plan in phases, each with its own tests that must pass before the next.
- Slice work vertically, through every layer at once. AI tends to go layer by layer, which delays the first real feedback.
- Have a second Claude, or another model, review the plan as a staff engineer would.
- Write detailed specs. The less ambiguity, the better the result.
- Or prototype: building is cheap now, so try many versions instead of writing a long document.

### Context (5)

- Quality starts to drop at around 300,000 to 400,000 tokens on the 1M-token model.
- Newcomers should stay under about 40% of the window and wrap up at 60%. Experienced users aim for under 30%.
- Rewind to before a failed attempt instead of adding corrections on top.
- Run `/compact` yourself and say what to keep, before it happens automatically.
- Use a subagent when you need only the conclusion, not all the output that led to it.

### Sessions (6)

- After each turn, choose: continue, rewind, clear, compact or hand off to a subagent.
- New task, new session. Closely related work can reuse the old one.
- Before rewinding, use "summarize from here" to leave a note about what was learned.
- `/compact` is quick but loses detail. `/clear` plus your own brief takes more work, and you control exactly what carries over.
- Recaps help you pick up a long session after a break.
- Name important sessions with `/rename` and return to them with `/resume`.

### CLAUDE.md and rules (8)

- Keep each file under 200 lines. HumanLayer's is 60.
- Give files in `.claude/rules/` a `paths:` setting, so they load only for matching files.
- Wrap rules for a specific area in `<important if="...">` tags so they aren't ignored in a long file.
- In a monorepo, use several `CLAUDE.md` files.
- Split long instructions into `.claude/rules/`.
- Test: a new developer should be able to open Claude, say "run the tests", and have it work first time.
- Finish your migrations. Half-migrated code teaches Claude the wrong pattern.
- Use `settings.json` for anything that must always hold, such as permissions or commit attribution.

### Agents (4)

- Build subagents for specific features, not general roles such as "backend engineer".
- Say "use subagents" to offload work and keep the main conversation clean.
- Use agent teams and git worktrees to work in parallel.
- Use separate contexts: one agent can find bugs another one wrote, even on the same model.

### Commands (3)

- Prefer commands to subagents for your workflows.
- Make a command for anything you repeat many times a day, and commit it to git.
- If you do it more than once a day, make it a skill or command.

### Skills (9)

- `context: fork` runs a skill in its own subagent, so only the result comes back.
- In a monorepo, put skills in subfolders.
- A skill is a folder. Use `references/`, `scripts/` and `examples/`.
- Add a "Gotchas" section and grow it each time Claude gets something wrong.
- The description is a trigger, not a summary. Write it to answer "when should I use this?"
- Leave out the obvious. Include what changes Claude's default behaviour.
- Give goals and constraints, not a rigid script.
- Include scripts, so Claude doesn't rewrite the same code each time.
- An exclamation mark before a command in backticks runs it when the skill loads and inserts the output.

### Hooks (5)

- Turn on hooks only when a skill needs them, such as one that blocks destructive commands.
- Log skill use with a hook, to see which skills are popular and which never trigger.
- Auto-format code after each edit.
- Send permission requests to a model that approves the safe ones.
- Use a Stop hook to make Claude verify its work before finishing.

### Workflows (5)

- Know `/model`, `/context`, `/usage` and `/config`. Consider Opus for planning and Sonnet for coding.
- Turn on visible thinking and the Explanatory output style to understand Claude's decisions.
- Use `ultrathink` for one hard question.
- `/focus` hides the intermediate steps and shows only the result.
- Adjust the effort level: low for speed, max for the hardest problems.

### Advanced workflows (9)

- Ask for ASCII diagrams to understand an architecture.
- `/loop` repeats a task locally. `/schedule` runs it in the cloud, even with your computer off.
- The Ralph Wiggum plugin keeps Claude working on long autonomous tasks.
- Allow commands by pattern with `/permissions`, instead of turning permissions off.
- `/sandbox` cut permission prompts by 84% inside Anthropic.
- Invest in skills that test your product, such as one that runs through the signup flow.
- Use auto mode instead of skipping permissions.
- Scan your history for safe commands to allow.
- Build a `/go` skill that tests the work end to end, simplifies the code and opens a PR.

### Git and pull requests (5)

- One feature per PR, and keep it small.
- Squash merge, for a history that's easy to revert and search.
- Commit at least once an hour, and whenever a task is done.
- Tag `@claude` on PRs to turn repeated review comments into lint rules.
- Use `/code-review` before merging.

### Debugging (6)

- Share screenshots when you're stuck.
- Connect a browser tool so Claude can read console logs itself.
- Have Claude run your server as a background task, so it can see the logs.
- Run `/doctor` for installation and configuration problems.
- Use a different model to review plans and code.
- Searching files directly works better than a vector database, which goes out of date.

### Utilities (5)

- Use a terminal such as Ghostty, iTerm or tmux instead of an IDE.
- Dictate prompts with `/voice` or Wispr Flow.
- Use hooks to have Claude Code give you spoken feedback.
- Show context use in the status line.
- Explore `settings.json` for smaller customisations.

### Daily (2)

- Update Claude Code.
- Read the changelog.

### Usage and limits (2)

- If you hit your limit, check Settings → Usage for a free reset before you pay.
- On Max or Ultra, you can link a Console organisation to claim monthly API credits. They don't cover Claude Code itself.

## Also worth reading in that repo

- [How the Claude Code team uses skills](https://github.com/shanraisshan/claude-code-best-practice/blob/main/tips/claude-thariq-tips-17-mar-26.md): nine kinds of skill worth building. Summarised in the [skill-writing guide](../guides/writing-skills.md#ideas-for-skills).
- [Session management](https://github.com/shanraisshan/claude-code-best-practice/blob/main/tips/claude-thariq-tips-16-apr-26.md): the full version of the context and session tips.
- [Research, plan, implement](https://github.com/shanraisshan/claude-code-best-practice/blob/main/development-workflows/rpi/rpi-workflow.md): a workflow with commands and agents included.
- [Settings reference](https://github.com/shanraisshan/claude-code-best-practice/blob/main/best-practice/claude-settings.md)
