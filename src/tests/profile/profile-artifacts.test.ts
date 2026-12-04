import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * The committed profile artifacts. Regression probe: the daily workflow
 * regenerates `profile.svg` from `terminal_profile.yml`, so the README embed and
 * the rendered output must not silently degrade to the mock adapter or to
 * placeholder icon dots.
 */
const REPO_ROOT = fileURLToPath(new URL("../../../", import.meta.url));

const readRepoFile = (path: string): string => readFileSync(join(REPO_ROOT, path), "utf-8");

/** Returns the `<g id="id">…</g>` element, counting nested `<g>` tags. */
const extractGroup = (svg: string, id: string): string => {
  const start = svg.indexOf(`<g id="${id}"`);
  if (start === -1) throw new Error(`profile.svg has no <g id="${id}"> group`);

  const tag = /<g\b[^>]*>|<\/g>/g;
  tag.lastIndex = start;
  let depth = 0;
  for (let match = tag.exec(svg); match !== null; match = tag.exec(svg)) {
    depth += match[0] === "</g>" ? -1 : 1;
    if (depth === 0) return svg.slice(start, match.index + match[0].length);
  }
  throw new Error(`profile.svg has an unterminated <g id="${id}"> group`);
};

const countTechStackIcons = (svg: string): number =>
  (extractGroup(svg, "tech-stack").match(/<svg x="\d+"/g) ?? []).length;

describe("README.md", () => {
  it("is exactly the three-line embed of profile.svg", () => {
    expect(readRepoFile("README.md")).toBe(
      '<div align="center">\n  <img src="profile.svg" alt="Terminal Profile" width="800">\n</div>\n',
    );
  });
});

describe("profile.svg", () => {
  it("renders the real owner instead of the mock adapter", () => {
    expect(readRepoFile("profile.svg")).not.toContain("Mock User");
  });

  it("renders no placeholder icon dot", () => {
    expect(readRepoFile("profile.svg")).not.toContain('r="9" fill="#727169"');
  });

  it("renders one icon node per declared tech-stack item", () => {
    expect(countTechStackIcons(readRepoFile("profile.svg"))).toBe(9);
  });
});
