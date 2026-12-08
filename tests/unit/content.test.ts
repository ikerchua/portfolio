import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { dictionaries } from "@/content/dictionary";
import { profile, socialLinks } from "@/content/profile";
import { projects, toolIndex } from "@/content/projects";
import { locales } from "@/content/types";

/** Same keys and same list lengths in every language, with no empty strings. */
function shape(value: unknown, trail = ""): string[] {
  if (typeof value === "string") {
    expect(value.trim(), `empty text at ${trail}`).not.toBe("");
    return [trail];
  }
  if (Array.isArray(value)) return value.flatMap((item, i) => shape(item, `${trail}[${i}]`));
  return Object.entries(value as object).flatMap(([key, item]) => shape(item, `${trail}.${key}`));
}

describe("content", () => {
  it("keeps the three languages in step", () => {
    const reference = shape(dictionaries.es);
    for (const locale of locales) expect(shape(dictionaries[locale])).toEqual(reference);
  });

  it("describes every project in every language", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const project of projects) {
      for (const locale of locales) {
        expect(project.tagline[locale]).toBeTruthy();
        expect(project.problem[locale]).toBeTruthy();
        expect(project.features[locale]).toHaveLength(project.features.es.length);
      }
    }
  });

  it("only references screenshots that exist, and every featured project has one", () => {
    for (const project of projects) {
      if (project.featured) expect(project.shots.length).toBeGreaterThan(0);
      for (const shot of project.shots) expect(existsSync(path.join("public", shot.src)), shot.src).toBe(true);
    }
  });

  it("announces a launch date only for Evorift and NEYVOR", () => {
    expect(projects.filter((p) => p.launch).map((p) => p.slug)).toEqual(["evorift", "neyvor"]);
  });

  it("lists only tools that some project really uses", () => {
    for (const group of toolIndex()) for (const tool of group.tools) expect(tool.usedIn.length).toBeGreaterThan(0);
  });

  it("never publishes the phone number or birth date", () => {
    const everything = JSON.stringify({ dictionaries, projects, profile });
    expect(everything).not.toMatch(/689\s?97\s?68\s?61/);
    expect(everything).not.toMatch(/03\s?\/\s?01\s?\/\s?2008/);
  });
});

describe("social links", () => {
  it("shows Instagram and X as pending until a username is written", () => {
    const links = socialLinks({ ...profile, instagram: "", x: "  " });
    expect(links.filter((l) => l.href === null).map((l) => l.id)).toEqual(["instagram", "x"]);
  });

  it("builds the link from a username, with or without @", () => {
    const links = socialLinks({ ...profile, instagram: "@iker.test", x: "ikertest" });
    expect(links.find((l) => l.id === "instagram")?.href).toBe("https://www.instagram.com/iker.test");
    expect(links.find((l) => l.id === "x")?.href).toBe("https://x.com/ikertest");
  });
});
