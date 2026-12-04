import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { getTechIcon } from "../../adapters/presentation/layers/tech-stack-icons";
import { loadConfigFromString } from "../../config/loader";
import type { Config } from "../../config/schema";

/**
 * This repository's own profile configuration, as the workflow and `pnpm build`
 * read it. Regression probe: the committed `terminal_profile.yml` must keep
 * loading, keep describing jvegaf, and keep naming brands that have an icon.
 */
const REPO_ROOT = fileURLToPath(new URL("../../../", import.meta.url));

const readRepoFile = (path: string): string => readFileSync(join(REPO_ROOT, path), "utf-8");

const loadRepoConfig = (): Config => {
  const result = loadConfigFromString(readRepoFile("terminal_profile.yml"));
  if (!result.ok) {
    throw new Error(`terminal_profile.yml is invalid: [${result.error.type}] ${result.error.message}`);
  }
  return result.value;
};

describe("terminal_profile.yml", () => {
  it("loads and is schema-valid", () => {
    const config = loadRepoConfig();

    expect(config.version).toBe(2);
    expect(config.profile_mode).toBe("story-driven");
  });

  it("describes jvegaf as the owner", () => {
    const { owner } = loadRepoConfig();

    expect(owner.username).toBe("jvegaf");
    expect(owner.name).toBe("Jose Vega");
  });

  it("declares nine tech-stack items that all resolve to a real brand icon", () => {
    const items = (loadRepoConfig().tech_stack?.categories ?? []).flatMap(
      (category) => category.items,
    );

    expect(items).toHaveLength(9);
    expect(items.filter((item) => getTechIcon(item) === null)).toEqual([]);
  });
});
