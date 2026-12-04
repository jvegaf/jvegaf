# Notice

The profile generator in this repository is vendored from the
[aytordev readme generator](https://github.com/aytordev/aytordev).

The following files come from that project and are used under the MIT license
reproduced verbatim in [`LICENSE-aytordev`](./LICENSE-aytordev):

- `src/` — the generator sources, except the three files listed below
- `package.json` — only its `name` field is specific to this repository
- `pnpm-lock.yaml`, `tsconfig.json`, `vitest.config.ts`, `biome.json` — used verbatim
- `LICENSE-aytordev` — the upstream `LICENSE` file, renamed so it stays distinct
  from this repository's own license

Three files under `src/` are locally modified:

- `src/adapters/presentation/layers/tech-stack-icons.ts` — adds the Simple Icons
  marks for the eight brands this profile uses (`rust`, `java`, `gnubash`,
  `fastapi`, `amazonwebservices`, `linux`, `git`, `github`), the `bash` and `aws`
  display-label aliases, and `DARK_THEME_COLOR_OVERRIDES`, which gives the four
  marks whose upstream colour is invisible on the Kanagawa background (`#1F1F28`)
  their brand's legible variant.
- `src/tests/adapters/presentation/layers/tech-stack-icons.test.ts` — covers those
  additions.
- `src/tests/adapters/presentation/layers/neofetch.renderer.test.ts` — replaces the
  upstream regex `[^]` with the equivalent `[\s\S]`; the match semantics are
  unchanged.

`.gitignore` is not the upstream file: it is a local rewrite covering this
repository's dependencies, environment files and build output.

The following files are authored here and are not part of the upstream project:

- `terminal_profile.yml` — jvegaf's own profile data
- `profile.svg` — the output generated from it
- `README.md` — the three-line embed of `profile.svg`, the same markup upstream uses
- `.github/workflows/update-profile.yml` — the scheduled regeneration workflow
- `NOTICE.md` — this file

Copyright (c) 2024 aytordev. This repository does not relicense the vendored
code; see `LICENSE-aytordev` for the full license text.

## Third-party icon data

The SVG path data in `src/adapters/presentation/layers/tech-stack-icons.ts`
comes from [Simple Icons](https://simpleicons.org) and is used under
CC0 1.0 Universal.
