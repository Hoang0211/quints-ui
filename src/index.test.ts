import { describe, expect, it } from "vitest";
import * as library from "./index";

// The bundle is marked "use client", so in a React Server Component every
// export is an opaque client reference: `Dialog.Content` can't be read off it,
// only a name exported on its own, like `DialogContent`, can be passed through.
// So each sub-component attached to a compound component must also be a named
// export. Sub-components are read off the exports, so new ones are covered too.

const exportsByName: Record<string, unknown> = library;

const subComponentCases = Object.entries(exportsByName).flatMap(([rootName, root]) => {
  if (root === null || (typeof root !== "object" && typeof root !== "function")) return [];
  return Object.keys(root)
    .filter((key) => /^[A-Z]/.test(key))
    .map((subName) => [rootName, subName] as const);
});

describe("compound component named exports", () => {
  it("finds the compound components to check", () => {
    const rootNames = new Set(subComponentCases.map(([rootName]) => rootName));
    expect([...rootNames]).toEqual(
      expect.arrayContaining([
        "Accordion",
        "Breadcrumb",
        "Card",
        "Dialog",
        "Dropdown",
        "Popover",
        "RadioGroup",
        "Select",
        "Table",
        "Tabs",
        "Toast",
      ]),
    );
  });

  it.each(subComponentCases)("exports %s.%s by name too", (rootName, subName) => {
    const root = exportsByName[rootName] as Record<string, unknown>;
    expect(exportsByName[`${rootName}${subName}`]).toBe(root[subName]);
  });
});
