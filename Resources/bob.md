---
tags:
  - ai
  - resources
---
# bob

- **Source:** [Bndrwe/bob on GitHub](https://github.com/Bndrwe/bob)

A 3D modeling, lighting and rendering engine for AI agents, in one 1.16 MB file. You describe what you want, the agent writes a short script, and Bob reports back problems such as holes or parts that don't quite touch.

- Exports GLB, STL, OBJ and 3MF, so models can go to Blender, a 3D printer or a game engine.
- Renders realistic images and video on the CPU. Also does skeletons and walk cycles.
- Runs natively on 64-bit Linux. Mac and Windows need Docker or WSL.
- MIT license. Very new: the repo was created on 2026-12-18.
- The "up to 403x faster than Blender" figure comes from Bob's own small test parts, where Blender's startup time makes up most of the difference.

## Getting started
Paste this to your agent:
```text
Install Bob from github.com/bndrwe/bob by running its installer: tools/install.sh on Linux or macOS, tools/install.ps1 in PowerShell on Windows. Then run `bob spec` to learn the language.
```

## Related
- Index: [[AI]]
- [[sculta]]: the engine it competes with; better for CAD files, Bob is better for realistic renders
- [[Motion and 3D Repos for Agents]]: has the Blender tools for agents
