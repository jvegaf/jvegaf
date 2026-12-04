# Notice

The profile generator in this repository is vendored from the
[aytordev readme generator](https://github.com/aytordev/aytordev).

The following files come from that project and are used under the MIT license
reproduced verbatim in [`LICENSE-aytordev`](./LICENSE-aytordev):

- `src/` — the generator sources
- `package.json`, `pnpm-lock.yaml` — only the `name` field of `package.json` is specific to this repo
- `tsconfig.json`, `vitest.config.ts`, `biome.json`, `.gitignore` — tooling configs

Only these files are specific to this repository:

- `terminal_profile.yml` — jvegaf's own profile data
- `profile.svg` — the output generated from it

Copyright (c) 2024 aytordev. This repository does not relicense the vendored
code; see `LICENSE-aytordev` for the full license text.

## Third-party icon data

The SVG path data in `src/adapters/presentation/layers/tech-stack-icons.ts`
comes from [Simple Icons](https://simpleicons.org) and is used under
CC0 1.0 Universal.
