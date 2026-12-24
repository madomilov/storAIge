# How to write better prompts

Drawn from Anthropic's documentation and the skill collections in this repo, checked on 24 December 2026. The sources are about Claude. Most of the advice should carry over to other models, but they don't test that.

To just copy something, see [everyday prompts](../prompts/everyday-prompts.md).

## The short version

Claude already knows how to write, code and plan. It doesn't know your situation. So a good prompt is mostly **information only you have**:

1. **What you want**, specifically.
2. **Why, and who it's for.**
3. **What it can't see**: decisions, constraints, things you already tried.
4. **What "done" looks like**, ideally something it can check itself.

Before adding a line, ask: *could Claude already know this, or find it by looking?* If so, leave it out.

A second test, from Anthropic: show the prompt to a colleague with no background on the task. If they'd be confused, so will Claude.

## A template to copy

Use the parts that help and delete the rest. For a small request, one clear sentence is enough.

```text
[What you want, in one sentence.]

Context: [who it's for, why you need it, what already exists]
Constraints: [what must or must not change, and the reason]
Done when: [a check that passes, or what the result must contain]
Out of scope: [what to leave alone]
```

Filled in:

```text
Add a CSV export button to the orders page.

Context: our accountant downloads orders every month and opens them in Excel.
Constraints: no new libraries, because we're trying to keep the bundle small.
Done when: the export respects the current filters, accents display correctly in
Excel, and there's a test covering an order with a comma in the customer name.
Out of scope: the invoices page, even though it has the same problem.
```

## Eight techniques, with examples

### 1. Say exactly what you want

Claude tends to take a request literally and do the smallest thing that satisfies it.

| Instead of | Try |
|---|---|
| Fix the login bug | Login fails after the session times out. Look at how tokens are refreshed in `src/auth/`, write a test that reproduces it, then fix it. |
| Make this essay better | Tighten this essay for a general reader. Keep my argument and tone. Cut repetition, and tell me which claims need a source. |
| Can you suggest some changes to this function? (when you want them made) | Change this function so it handles empty lists. |

If you want the full version, say so and list what that includes: "be ambitious: include empty and error states, saving, and keyboard navigation".

### 2. Give the reason

A reason lets Claude handle cases your rule didn't mention.

| Instead of | Try |
|---|---|
| Never use tables. | This will be read aloud by a screen reader, so avoid tables and anything else that depends on layout. |
| Keep it short. | I'll read this on my phone just before the meeting, so I need the decision and the two main risks. |

### 3. Give it a way to check its work

Boris Cherny, who created Claude Code, calls this the most important tip for using it. Without a check, Claude stops when the work *looks* finished, and you do the testing.

```text
Run the auth tests afterwards and keep going until they pass. Show me the command
and its output.
```

It works outside code too:

```text
Before you finish, compare every figure in the summary with the spreadsheet. List any
that don't match.
```

Name a specific check. A general "double-check your work" does little on current models.

### 4. Have it interview you

When you can't describe what you want yet, ask for questions instead of guessing:

```text
I want to redesign how our club handles event sign-ups, but I haven't thought it
through. Interview me until you could write the plan. For each question, give me the
answer you'd recommend. Then write it to PLAN.md.
```

Then **start a new session** to carry out the plan, so it begins without all the back-and-forth. The [`grill-me`](../skills/planning/grill-me/SKILL.md) skill turns this into a command.

### 5. Say what to do, not what to avoid

Naming the thing you don't want draws attention to it.

| Instead of | Try |
|---|---|
| Don't use jargon, and don't be too formal. | Write as you'd explain it to a smart friend who works in another field. |
| Don't write long comments. | Write one-line comments, only where the code isn't obvious. |

A plain "don't" is still right for a real limit: "don't edit `src/gen/`, because it's generated".

### 6. Show examples

Examples are the most reliable way to get a specific format or tone. Anthropic suggests three to five, realistic and **different from each other**. If they're all alike, Claude copies the details you didn't mean, such as their length.

```text
Sort each message into: bug, question or request.

<examples>
<example>"The app closes when I upload a photo" → bug</example>
<example>"Is there a student discount?" → question</example>
<example>"Would love a dark mode, the white hurts at night" → request</example>
<example>"Why can't I export to PDF?" → request (the feature doesn't exist yet)</example>
</examples>
```

The last one earns its place: it settles a case that could go either way.

### 7. Separate the material from the instructions

When you paste something long, label it and put your question **at the end**. Anthropic measured up to 30% better answers from that order with long, complex material.

```text
<contract>
[paste]
</contract>

<email_from_landlord>
[paste]
</email_from_landlord>

Does the contract allow the increase the landlord is asking for? Quote the clauses you
rely on before you answer.
```

Asking for quotes first keeps the answer tied to the text. The tag names can be anything that describes the content.

### 8. Start over instead of arguing

If two corrections haven't worked, a third rarely does: the failed attempts are still in the conversation, being re-read. Start a new session, or go back to before the mistake, with one better prompt that includes what you learned.

## Habits to drop

This was reasonable advice for older models. Anthropic now says it does little, or makes results worse.

| Old habit | Do this instead |
|---|---|
| `CRITICAL: You MUST ALWAYS...` | State it once, plainly, with the reason. Shouting makes current models over-apply a rule. |
| "Think step by step", "think hard" | Raise the effort or reasoning setting in your tool. |
| "Be thorough", "don't be lazy" | Say what complete means: "cover every file that calls this function". |
| "Try to include a summary if possible" | "Include a summary." Soft wording is read as optional. |
| Long step-by-step scripts | Give the goal, the limits and the check. Keep steps when the order really matters. |
| "Be concise" everywhere | Say who's reading and what they need. Opus 5.6 is already concise, and a blanket rule can make its writing harder to follow. |
| "You are a world-class expert..." | One sentence on the role is fine. Context does more than praise. |
| Describing your folder structure | Leave it out. The agent reads the project. |

## Instructions that apply every time

For anything you'd otherwise repeat, use your project's instruction file. Most coding agents read `AGENTS.md`; Claude Code reads that or `CLAUDE.md`. It's loaded in every session, so every line has a cost.

**Put in:** the commands to test and build, decisions that aren't in the code, misleading parts of the project, and anything you've had to correct twice.

**Leave out:** what the agent can see in the code, general advice such as "write clean code", and long procedures. Those belong in a [skill](writing-skills.md).

Keep it under 200 lines. When an agent ignores a line, the file is usually too long, or the rule needs enforcing instead of asking:

| How firm is it? | Where it goes |
|---|---|
| A preference | Your prompt or the instruction file |
| A procedure for some tasks | A skill |
| No exceptions, ever | Something the agent can't skip: a permission setting, a hook or a check that runs on every change |

## Where the sources disagree

**Forceful or calm wording?** Superpowers uses "MUST" and "no exceptions" throughout, and cites a study in which persuasion techniques raised compliance from 33% to 72%. That study tested getting models to agree to *objectionable* requests, so it says little about everyday instructions. Anthropic says to use normal volume on current models. *My advice: stay calm by default. Superpowers' own testing narrows its approach to one case: a rule Claude knows and still skips under pressure. If a rule matters that much, a hook is more reliable than either.*

**What goes in a skill's description?** Superpowers says only *when* to use it, because Claude may follow a summary and skip the full skill. Anthropic says what it does *and* when. *My advice: a short "what", then a detailed "when". Never list the steps.*

**How much to steer?** Matt Pocock's skills and Superpowers set out a process. Anthropic says to give goals and constraints. *My advice: fix the process where skipping a step causes harm, such as debugging or releases, and leave the rest open.*

**Simplified Technical English?** Matt's `wait-what` asks for it. Anthropic's audit guide says it makes current models write worse. *My advice: ask for plain language for a named reader.*

## If you use the Claude API

Everything above applies. Also:

- **Effort** is the main control for depth, cost and speed. For Opus 5.6, Anthropic suggests starting at `medium`.
- **For JSON, use structured outputs**, not "respond ONLY with valid JSON". Starting Claude's reply for it (prefill) no longer works on current models.
- **Don't ask it to write out its reasoning.** Some current models may refuse. Ask for a short explanation of the answer.
- **Test prompt changes on real cases.** Run each version several times, and include a run without the instruction. If the results match, delete the instruction.
- **Check the page for your model.** Anthropic keeps [a guide for each one](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#model-specific-guidance).

## Sources

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) (Anthropic)
- [Prompting Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) (Anthropic)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) (Anthropic). If you read only one, read this.
- [Prompt audit](https://github.com/anthropics/skills/blob/main/skills/claude-api/shared/prompt-audit.md), from Anthropic's `claude-api` skill
- [Writing for agents](../skills/ai/writing-for-agents/SKILL.md) (Matt Pocock)
- [Writing skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) and [persuasion principles](https://github.com/obra/superpowers/blob/main/skills/writing-skills/references/persuasion-principles.md) (Superpowers)
- [Claude Code tips](../claude-code/tips.md)
