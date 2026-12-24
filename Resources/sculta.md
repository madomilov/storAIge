---
tags:
  - ai
  - resources
---
# sculta

- **Source:** [wrong-nebula/sculta on GitHub](https://github.com/wrong-nebula/sculta)

A small 3D modeling engine for AI agents, written in Rust. Meant to replace scripting Blender for modeling parts.

- Exports STEP (CAD), STL and 3MF (3D printing), GLB and others, and converts between about 20 formats.
- Can check a design with rules, such as the clearance between two parts, and draws dimensioned blueprints.
- Its renders are simple previews, not realistic images.
- Works through a CLI, an MCP server or an agent skill.
- GPL-3.0 license, with a move to MIT/Apache under discussion. New: the repo was created on 2026-12-02.
- The speed and token savings over Blender are the author's own benchmarks.

## Getting started
```bash
npx skills add wrong-nebula/sculta
```

## Related
- Index: [[AI]]
- [[bob]]: newer engine with a similar script language; better for realistic renders and animation
- [[Motion and 3D Repos for Agents]]: has the Blender tools for agents
