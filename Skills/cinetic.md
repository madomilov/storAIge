---
tags:
  - ai
  - prompting
  - resources
---
# cinetic

- **Source:** [Leonxlnx/cinetic on GitHub](https://github.com/Leonxlnx/cinetic)

A motion design skill for coding agents. You give it a brief for a launch film, feature demo, product update or explainer, and it helps the agent write the script, animate the artwork, cut to music and check the export.

- Default output is 1920 × 1080 at 60 fps.
- Local rendering tools need Python 3.10+ and FFmpeg.
- The plugin version also includes the older Cinetic 2 Remotion kit.
- TypeScript, MIT license.

## Getting started
Standalone skill:
```bash
npx skills add Leonxlnx/cinetic --skill cinetic-studio
```

Or as a plugin, in Claude Code:
```text
/plugin marketplace add Leonxlnx/cinetic
/plugin install cinetic@cinetic
```

## Related
- Index: [[AI]]
- [[hyperframes]]: another way to make videos from code
- [[Video Editing Taste Skill]]: prompt for teaching an agent editing choices
- [[MengTo Skills]]: has video editing and procedural film skills
- [[Motion and 3D Repos for Agents]]: more motion design skills
