# Understand-Anything

[KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) turns a codebase, a folder of notes or a Figma file into an interactive map you can explore and ask questions about. It works with Claude Code, Codex, Cursor, Copilot and others. MIT license. Checked on 24 December 2026.

**When it's worth it:** you've joined or inherited a large project and need to know how it fits together. For a small one, asking your agent directly is quicker and cheaper.

Run `/understand` first. Most of its other nine skills read the map that one creates.

## Things to watch out for

- **The first run can use a lot of tokens** on a large project. Try one folder first, for example `/understand src/frontend`.
- **`/understand-publish` sends your project's map to a paid outside service.** Maps are private by default, and `--public` shows one to anyone with the link. Nothing else in its skills uploads your code.
- **It checks GitHub for updates daily.** Set `UA_NO_UPDATE_CHECK=1` to stop that.
- **It needs Node 22 and pnpm 10**, or newer.
- **The skills can't be copied one by one**, because they all use code from the plugin's main folder.
