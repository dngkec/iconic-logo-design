# Iconic Logo & Identity Design

A Codex skill for designing and reviewing logos, wordmarks, favicons and branded app icons. Study the audience and real setting, draw competing ideas in PhotoCraft and compare them with a simple control. Reject the whole set if none earns a recommendation. See [two failed studies and how to restart](skill/references/concept.md#two-failed-studies-and-how-to-restart).

## Install for all your Codex projects

Use Node.js 20 or later with npm and Git.

```sh
npx --yes github:dngkec/iconic-logo-design#v1.1.0
```

Or run `node install.mjs` from a checkout. The installer has no package dependencies. It copies the skill to `~/.agents/skills/iconic-logo-design` and leaves your project files and global instructions alone. An unchanged v1.0.0 installation upgrades automatically. A repeat install preserves matching files. If you customized the skill, the installer stops so you can save your changes before upgrading.

## Use in Codex

Start a new session and try this prompt.

> Use $iconic-logo-design to critique my app icon. Compare its silhouette at 16 and 32 px and flag any counters that close up. Keep the original unchanged.

For new designs and revisions, install PhotoCraft separately. The [production guide](skill/references/production.md) includes a macOS CLI example. Without PhotoCraft you can still critique work and explore provisional concepts.

Read the [workflow](skill/SKILL.md) and [designer case studies](skill/references/cases.md). Run `npm test` to check the installer in temporary home directories.

## A visual regression study

In a fictional bilingual book, two people read the same page across a table. Neither reader gets priority. The publisher's spine mark should survive a half-turn. Each sheet shows enlarged studies, 24 px, 16 px and rotated 24 px versions.

![Opposed text bars and angular spine symbols at four scales and orientations](https://raw.githubusercontent.com/dngkec/iconic-logo-design/v1.1.0/docs/spine-studies.png)

All four pass the rotation test. The first resembles paragraph alignment. The sharp S shapes could belong to a sports team. For the second round, two curves turn like leaves of paper.

![Four spacing trials showing progressively shorter tips in a two-part S](https://raw.githubusercontent.com/dngkec/iconic-logo-design/v1.1.0/docs/spine-spacing.png)

The second drawing keeps the letter together while opening the space between the tips. At the far right the pieces start to drift apart. This is a design study, pending print and audience review. The [concept guide](skill/references/concept.md) explains the decisions.

## License

[MIT](LICENSE) covers this repository. PhotoCraft and the linked publications are separate works.
