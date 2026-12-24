# storAIge

Skills, prompts, tools and guides for working with AI, sorted by what you want to do. The 50 skills here are ready to install, and they work with Claude Code, Codex, Cursor and other coding agents.

## What are you working on?

- [Design and web](#design-and-web)
- [Video and motion](#video-and-motion)
- [3D](#3d)
- [Coding](#coding)
- [Documents](#documents)
- [Planning and learning](#planning-and-learning)
- [Working with AI](#working-with-ai)
- [Only for Claude Code](#only-for-claude-code)

Each topic shows everything about it in one place, so some things appear more than once.

**Skill** means it's in this repo, ready to [install](#install-a-skill). **Collection**, **Tool** and **Library** are links to other projects. **Prompt** and **Guide** are pages here.

A ✓ means it's been used for real. The other skills were looked over and scanned for anything harmful, but not tried yet. Linked projects weren't audited.

## Design and web

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Give a page a look of its own | [frontend-design](skills/design/frontend-design/SKILL.md) | Skill | |
| Avoid or remove the generic AI look | [no-ai-design-slop](skills/design/no-ai-design-slop/SKILL.md) | Skill | |
| Design or rewrite a landing page | [landing-page](skills/design/landing-page/SKILL.md) | Skill | Covers the text too |
| Add tasteful animation to a site or app | [animation-systems](skills/design/animation-systems/SKILL.md) | Skill | |
| Put an interactive 3D scene on a page | [threejs](skills/3d/threejs/SKILL.md) | Skill | |
| Compare several versions of an interface | [prototype](skills/coding/prototype/SKILL.md) | Skill | The code is meant to be thrown away |
| Give slides, documents or pages a matching theme | [theme-factory](skills/design/theme-factory/SKILL.md) | Skill | Ten ready-made themes |
| Make a poster or other still artwork | [canvas-design](skills/design/canvas-design/SKILL.md) | Skill | Exports PNG or PDF |
| Make generative art you can adjust | [algorithmic-art](skills/design/algorithmic-art/SKILL.md) | Skill | Uses p5.js |
| Match the style of a site you like | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | Collection | Copy one `DESIGN.md` into your project |
| Build a specific web effect, such as glass, particles or scroll scenes | [MengTo/Skills](https://github.com/MengTo/Skills) | Collection | 117 web design skills; take only the one you need |
| Animate a page with code | [GSAP](https://github.com/greensock/GSAP) | Library | Free, under its own license |

## Video and motion

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Make a launch film, product film or motion graphics | [cinetic-studio](skills/video/cinetic-studio/SKILL.md) | Skill | Needs Python 3.10 and FFmpeg |
| Make a 30–90 second explainer | [explainer-video](skills/video/explainer-video/SKILL.md) | Skill | Needs Remotion for a finished video |
| Add graphics over someone talking | [talking-head-b-roll](skills/video/talking-head-b-roll/SKILL.md) | Skill | Needs Node, FFmpeg, Chrome, and whisper.cpp or an ElevenLabs key |
| Add name titles over a video | [lower-thirds](skills/video/lower-thirds/SKILL.md) | Skill | Needs Node, FFmpeg and Chrome |
| Decide the look and pace before animating | [motion-art-direction](skills/video/motion-art-direction/SKILL.md) | Skill | |
| Fix animation that feels stiff or cheap | [animation-principles](skills/video/animation-principles/SKILL.md) | Skill | |
| Teach an agent editing taste | [Editing taste](prompts/editing-taste.md) | Prompt | Comes with 22 tutorials |
| Edit footage or make videos from HTML | [hyperframes](https://github.com/heygen-com/hyperframes) | Tool | |
| Make titles, animated charts or infographics | [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) | Collection | Five of its skills are already above |
| Turn a long video into a short one | [MengTo/Skills](https://github.com/MengTo/Skills) | Collection | Many of its video skills are built around its author's own setup |
| Animate a website or app | [animation-systems](skills/design/animation-systems/SKILL.md) | Skill | |
| Make videos with React code | [Remotion](https://github.com/remotion-dev/remotion) and [its skills](https://github.com/remotion-dev/skills) | Library | Free for individuals and companies of up to 3 people |
| Animate maths and diagrams | [Manim](https://github.com/ManimCommunity/manim) | Library | Python |
| Cut and join video with code | [MoviePy](https://github.com/Zulko/moviepy) | Library | Python |
| Make music or sound in the browser | [Tone.js](https://github.com/Tonejs/Tone.js) | Library | |

## 3D

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Build an interactive 3D scene for the web | [threejs](skills/3d/threejs/SKILL.md) | Skill | |
| Model something without Blender | [bob](https://github.com/Bndrwe/bob) or [sculta](https://github.com/wrong-nebula/sculta) | Tool | [Which one to choose](tools/3d-engines.md) |
| Let an agent control Blender | [Blender MCP](https://github.com/ahujasid/mcp-for-blender) | Tool | |
| Get better results in Blender | [blender-skills](https://github.com/arjun988/blender-skills) | Collection | 95 skills, but half are 30 lines or shorter |
| Make a 3D game or world in the browser | [MengTo/Skills](https://github.com/MengTo/Skills) | Collection | About 50 skills each for 3D and games |
| Use Three.js in React | [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | Library | |
| Add glow, blur and other camera effects | [Postprocessing](https://github.com/pmndrs/postprocessing) | Library | For Three.js |
| Reuse ready-made shader code | [LYGIA](https://github.com/patriciogonzalezvivo/lygia) | Library | Commercial use needs a paid license or sponsorship |
| Add physics | [Rapier](https://github.com/dimforge/rapier) | Library | 2D and 3D |

## Coding

Most of these come from Matt Pocock and work as a set. [How they fit together](guides/matt-pocock-workflow.md) shows the order and which ones need each other.

**Plan and build**

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Find out which coding skill to use | [ask-matt](skills/coding/ask-matt/SKILL.md) | Skill | Needs the whole set |
| Prepare a project for these skills | [setup-matt-pocock-skills](skills/coding/setup-matt-pocock-skills/SKILL.md) | Skill | Run it once per project |
| Settle a plan, and record the decisions | [grill-with-docs](skills/coding/grill-with-docs/SKILL.md) | Skill | |
| Turn a conversation into a spec | [to-spec](skills/coding/to-spec/SKILL.md) | Skill | |
| Split a spec into small tasks | [to-tickets](skills/coding/to-tickets/SKILL.md) | Skill | |
| Plan something too big for one session | [wayfinder](skills/coding/wayfinder/SKILL.md) | Skill | |
| Build one task | [implement](skills/coding/implement/SKILL.md) | Skill | |
| Build a whole spec, with agents in parallel | [implement-spec](skills/coding/implement-spec/SKILL.md) | Skill | |
| Write the tests first | [tdd](skills/coding/tdd/SKILL.md) | Skill | |
| Test an idea with throwaway code | [prototype](skills/coding/prototype/SKILL.md) | Skill | |
| Reuse a proven project instead of starting from zero | [Search open source first](prompts/search-open-source-first.md) | Prompt | A rule for your project |
| Have an agent follow a full method by itself | [Superpowers](https://github.com/obra/superpowers) | Collection | [Read this first](tools/superpowers.md) |

**Fix, test and review**

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Find the cause of a hard bug | [diagnosing-bugs](skills/coding/diagnosing-bugs/SKILL.md) | Skill | |
| Make an agent prove that something works | [verification-before-completion](skills/coding/verification-before-completion/SKILL.md) | Skill | |
| Test a web app in a real browser | [webapp-testing](skills/coding/webapp-testing/SKILL.md) | Skill | Needs Python and Playwright |
| Review code changes | [code-review](skills/coding/code-review/SKILL.md) | Skill | Replaces Claude Code's own `/code-review` |
| Judge review comments before acting on them | [receiving-code-review](skills/coding/receiving-code-review/SKILL.md) | Skill | |
| Describe a pull request | [pr](skills/coding/pr/SKILL.md) | Skill | |
| Look for security bugs | [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | Collection | Only for systems you have permission to test |

**Understand and look after a project**

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Explore an unfamiliar codebase as a map | [Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | Tool | [What to watch out for](tools/understand-anything.md) |
| Find where the design could be simpler | [improve-codebase-architecture](skills/coding/improve-codebase-architecture/SKILL.md) | Skill | |
| Design simple interfaces between parts | [codebase-design](skills/coding/codebase-design/SKILL.md) | Skill | |
| Keep a glossary and a record of decisions | [domain-modeling](skills/coding/domain-modeling/SKILL.md) | Skill | |
| Sort incoming issues | [triage](skills/coding/triage/SKILL.md) | Skill | |
| Learn from a session that went badly | [retro](skills/coding/retro/SKILL.md) | Skill | |
| Guide a person through steps an agent can't do | [wizard](skills/coding/wizard/SKILL.md) | Skill | Creates a bash script |

## Documents

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Create or edit Word files | [docx](skills/documents/docx/SKILL.md) | Skill | Needs Node, Pandoc and LibreOffice for some tasks |
| Read, fill in, join or create PDFs | [pdf](skills/documents/pdf/SKILL.md) | Skill | Needs Python |
| Create or edit PowerPoint files | [pptx](skills/documents/pptx/SKILL.md) | Skill | Needs Node, Python and LibreOffice for some tasks |
| Create, edit or clean spreadsheets | [xlsx](skills/documents/xlsx/SKILL.md) | Skill | Needs Python and LibreOffice |
| Give a document or slides a matching theme | [theme-factory](skills/design/theme-factory/SKILL.md) | Skill | |

The Claude desktop app already has its own versions of the first four.

## Planning and learning

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Turn a vague idea into a clear plan | ✓ [grill-me](skills/planning/grill-me/SKILL.md) | Skill | Also install `grilling` |
| Be interviewed one round at a time | ✓ [grilling](skills/planning/grilling/SKILL.md) | Skill | The method behind `grill-me` |
| Get answers from someone else | [to-questionnaire](skills/planning/to-questionnaire/SKILL.md) | Skill | |
| Research a question from good sources | [research](skills/planning/research/SKILL.md) | Skill | Saves a page with its sources |
| See what people are saying about a topic now | [last30days](https://github.com/mvanhorn/last30days-skill) | Tool | Reddit and Hacker News work without setup |
| Learn a subject over several sessions | [teach](skills/planning/teach/SKILL.md) | Skill | |

## Working with AI

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Write better prompts | [How to write better prompts](guides/prompting.md) | Guide | Start here |
| Copy a prompt that works | [Everyday prompts](prompts/everyday-prompts.md) | Prompt | |
| Write your own skill | [How to write your own skills](guides/writing-skills.md) | Guide | |
| Have an agent write or test a skill | [skill-creator](skills/ai/skill-creator/SKILL.md) | Skill | Some parts need Claude Code |
| Write instructions that agents follow | [writing-for-agents](skills/ai/writing-for-agents/SKILL.md) | Skill | |
| Continue in a new session without losing the thread | [handoff](skills/ai/handoff/SKILL.md) | Skill | |
| Get a confusing answer explained again | [wait-what](skills/ai/wait-what/SKILL.md) | Skill | |
| Connect an AI to another service | [mcp-builder](skills/ai/mcp-builder/SKILL.md) | Skill | Python or TypeScript |
| Let an agent control a program you already use | [CLI-Anything](https://github.com/HKUDS/CLI-Anything) | Tool | Has ready-made versions for many programs |
| Find more skills | [Where to find more skills](tools/more-collections.md) | Guide | Nothing on that page has been reviewed |

## Only for Claude Code

| When you want to... | Use | Type | Good to know |
|---|---|---|---|
| Get more out of Claude Code | [Claude Code tips](claude-code/tips.md) | Guide | 84 tips, with ten to start with |
| Use plugins, settings and built-in checks | [Claude Code extras](claude-code/extras.md) | Guide | |

## Install a skill

You need [Node](https://nodejs.org) and access to this repo. Run this in your project, then pick the skills and the AI tools you want:

```powershell
npx skills add madomilov/storAIge
```

To install only the ones you name:

```powershell
npx skills add madomilov/storAIge --skill grill-me grilling
```

Add `-g` to install for all your projects.

**Install a few, not all 50.** An agent reads the description of every installed skill, so too many make it worse at choosing the right one.

## Add something

Open this repo with any coding agent and give it a link: "add this". It follows the rules in [AGENTS.md](AGENTS.md), which cover what gets in, where it goes and how it's checked.

[SOURCES.md](SOURCES.md) lists where every copied skill came from, and its license.
