---
tags:
  - ai
  - prompting
  - resources
---
# last30days-skill

- **Source:** [mvanhorn/last30days-skill on GitHub](https://github.com/mvanhorn/last30days-skill)

An agent skill that researches what people have said about any topic in the last 30 days, ranked by engagement (upvotes, likes, views, betting odds).

- Searches Reddit, X, YouTube, TikTok, Instagram Reels, Hacker News, Polymarket, GitHub and more.
- Reddit, HN, Polymarket and GitHub work with no setup. A setup wizard unlocks the others.
- Example: `/last30days Peter Steinberger` before a meeting.
- Python, MIT license.

## Getting started
In Claude Code:
```text
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days
```

Other agents:
```bash
npx skills add mvanhorn/last30days-skill -g
```

## Related
- Index: [[AI]]
- [[Search Open-Source Before Coding]]: also about researching before you start
