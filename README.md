# Iconic Logo & Identity Design

A Codex skill for designing and reviewing logos, wordmarks, favicons and branded app icons. Start with three distinct ideas, build the strongest in black and white in PhotoCraft, then test it at 16, 24, 32, 64 and 512 pixels.

## Install for all your Codex projects

Use Node.js 20 or later with npm and Git.

```sh
npx --yes github:dngkec/iconic-logo-design#v1.0.0
```

Or run `node install.mjs` from a checkout. The installer has no package dependencies. It copies the skill to `~/.agents/skills/iconic-logo-design` and leaves your project files and global instructions alone. A repeat install preserves matching files. If the destination differs, move it aside after reviewing your changes and run the installer again.

## Use in Codex

Start a new session and try this prompt.

> Use $iconic-logo-design to critique my app icon. Compare its silhouette at 16 and 32 px and flag any counters that close up. Keep the original unchanged.

For new designs and revisions, install PhotoCraft separately. The [production guide](skill/references/production.md) includes a macOS CLI example. Without PhotoCraft you can still critique work and explore provisional concepts.

Read the [workflow](skill/SKILL.md) and [designer case studies](skill/references/cases.md). Run `npm test` to check the installer in temporary home directories.

## License

[MIT](LICENSE) covers this repository. PhotoCraft and the linked publications are separate works.
