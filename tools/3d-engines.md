# 3D engines for agents: bob, sculta or Blender?

Both [bob](https://github.com/Bndrwe/bob) and [sculta](https://github.com/wrong-nebula/sculta) let an agent build 3D models by writing short scripts, without Blender. Both are weeks old, so expect changes. Checked on 24 December 2026.

| | bob | sculta | Blender, through [Blender MCP](https://github.com/ahujasid/mcp-for-blender) |
|---|---|---|---|
| **Best for** | Realistic images, video and characters | Precise parts and CAD files | Anything that needs a full 3D program |
| **Exports** | GLB, STL, OBJ, 3MF | STEP, STL, 3MF, GLB and others | Whatever Blender supports |
| **Also does** | Skeletons, walk cycles, checks for holes and gaps | Clearance rules, blueprints with dimensions | Everything Blender does |
| **Renders** | Realistic | Simple previews | Realistic |
| **Runs on** | 64-bit Linux. Mac and Windows need Docker or WSL. | Linux, Mac and Windows | Wherever Blender runs |
| **License** | MIT | GPL-3.0 | GPL-3.0 |

## Check the claims

- **bob's "up to 403x faster than Blender"** comes from its own small test parts, where Blender's startup time makes up most of the difference.
- **sculta's speed and token savings** over Blender are its author's own benchmarks.
