---
tags:
  - ai
  - prompting
  - resources
---
# Claude-BugHunter

- **Source:** [elementalsouls/Claude-BugHunter on GitHub](https://github.com/elementalsouls/Claude-BugHunter)

A Claude Code skill bundle for bug hunting and external red-team work, by Sachin Sharma.

- 88 skills and 17 slash commands. Skills load on their own when you describe what you're testing.
- Web app skills built from 681 disclosed HackerOne reports, plus enterprise targets (M365/Entra, Okta, cloud IAM...).
- Also covers triage, severity and report writing.
- For authorized, in-scope testing only. The README warns that Anthropic's cyber safeguards can block some of this work by default, even when it is authorized.

## Getting started
In Claude Code:
```text
/plugin marketplace add elementalsouls/Claude-BugHunter
/plugin install claude-bughunter@elementalsouls
```

## Related
- Index: [[AI]]
- [[claude-code-best-practice]]: how skills, commands and plugins work in Claude Code
