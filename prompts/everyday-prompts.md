# Everyday prompts

Prompts to copy, for moments that come up again and again. The [prompting guide](../guides/prompting.md) explains why they work.

## For any task

Use the parts that help and delete the rest.

```text
[What you want, in one sentence.]

Context: [who it's for, why you need it, what already exists]
Constraints: [what must or must not change, and the reason]
Done when: [a check that passes, or what the result must contain]
Out of scope: [what to leave alone]
```

## When the idea is still vague

```text
I want to [goal], but I haven't thought it through. Interview me until you could write
the plan. For each question, give me the answer you'd recommend. Then write it to
PLAN.md.
```

The [`grill-me`](../skills/planning/grill-me/SKILL.md) skill does this as a command.

## When you want a real opinion

```text
Here's my plan. Argue against it as someone who has seen this fail. What's the most
likely way it goes wrong, and what would you do instead?
```

## When the first attempt works but is ugly

```text
Knowing what you know now, how would you do this from scratch? If that's clearly
better, replace what you have.
```

## When you don't trust the result

```text
Prove this works. Show me the behaviour before and after the change.
```

## When you need to understand something

```text
Explain how [X] works, then ask me three questions to check I understood. Don't give me
the answers until I've tried.
```

## When you want a review without nitpicking

```text
Use a subagent to compare the changes with SPEC.md. Report only missing requirements
and things that would give wrong results. Skip style.
```

## When a session went badly

```text
What did you have to work out, or get wrong, that a line in AGENTS.md would have
prevented? Suggest the smallest edit.
```

## When you're handing work to an agent for later

Adapted from Matt Pocock's [agent brief](../skills/coding/triage/AGENT-BRIEF.md).

```text
Current behaviour: [what happens now]
Desired behaviour: [what should happen, including edge cases]
Acceptance criteria:
- [ ] [something that can be tested]
Out of scope: [what not to touch]
```

Describe behaviour here, not file names and line numbers. Those may have changed by the time the agent starts.
