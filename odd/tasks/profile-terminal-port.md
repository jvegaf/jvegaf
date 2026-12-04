# Profile terminal port

Replace the hand-written markdown profile README with the aytordev terminal-profile generator, configured with jvegaf's own data.
Reference clone (read-only source of truth): `~/Code/github-readme/aytordev`.
Branch: `feat/terminal-profile`.

## Specs

- **S1** — User request, verbatim: "quiero que me refactorices mi github readme que esta en este repo, para que quede igual que el de aytordev que he clonado en ~/Code/github-readme/aytordev"
- **S2** — Chosen scope, verbatim from the selected option: "Copio src/, package.json, terminal_profile.yml con TUS datos (Rust, CAMcraft, dubme, harmony…) y el README de una línea. Suma el workflow de auto-update del SVG. ~10k líneas vendorizadas, con la licencia de aytordev incluida."
- **S3** — `terminal_profile.yml` carries jvegaf's data: owner `jvegaf` / "Jose Vega"; positioning Rust · Python · CNC · local AI; projects `camcraft`, `dubme`, `harmony`, `Moji`, `crate`; stack `rust, java, nodejs, aws, bash, linux, fastapi, git, github`; contact `github @jvegaf`. Facts not evidenced in the current README or in jvegaf's public GitHub API are omitted, never invented.
- **S4** — `README.md` has the same shape as aytordev's: `<div align="center">` with `<img src="profile.svg" alt="Terminal Profile" width="800">` and nothing else.
- **S5** — `.github/workflows/update-profile.yml` regenerates and commits `profile.svg` automatically, adapted to `jvegaf/jvegaf`, and documents the one secret it needs by name only.
- **S6** — The vendored code keeps its license/attribution file and the repo states where the app came from.
- **S7** — Verification: `pnpm install`, `pnpm test`, `pnpm lint` and `pnpm build` all exit 0 and `pnpm build` writes a well-formed `profile.svg`.

## Tasks

- **T1** — Vendor the generator app at the repo root (`src/`, `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `vitest.config.ts`, `biome.json`, `.gitignore`) and get `pnpm install && pnpm test && pnpm lint` green. Specs: S1, S2, S7.
- **T2** — Author `terminal_profile.yml` with jvegaf's data. Specs: S3.
- **T3** — Run `pnpm build` and commit the generated `profile.svg`. Specs: S3, S7.
- **T4** — Add `.github/workflows/update-profile.yml`. Specs: S5.
- **T5** — Replace `README.md` with the one-liner and add the attribution/license notice. Specs: S4, S6.

## Log

- **L1** — "quiero que me refactorices mi github readme que esta en este repo, para que quede igual que el de aytordev que he clonado en ~/Code/github-readme/aytordev"
- **L2** — Scope decision by the user: full port of the generator including the auto-update workflow (option 1 of 3).
- **L3** — Evidence: aytordev `README.md` is 89 bytes and only embeds `profile.svg`; the visual result comes from `src/` (137 files, ~10.2k TS lines) driven by `terminal_profile.yml` (schema v2, `profile_mode: story-driven`).
- **L4** — Evidence: `jvegaf/jvegaf` is the profile repo (`main`, plus an `output` branch used by the snake workflow); working tree was clean and `README.md` is the only prose artifact.
