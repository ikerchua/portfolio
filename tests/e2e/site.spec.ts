import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** Fails the test on any console error or uncaught exception. */
function watch(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

const noOverflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

/** Scrolls through the page so scroll-revealed blocks are visible before auditing. */
async function revealAll(page: Page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 400) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(30);
  }
}

test.describe("intro", () => {
  test("plays once, can be skipped and leaves the finished hero", async ({ page }) => {
    const errors = watch(page);
    await page.goto("/es");
    const button = page.getByTestId("intro-button");
    await expect(button).toHaveAttribute("data-playing", "true");
    await button.click();
    await expect(button).toHaveAttribute("data-playing", "false");
    await expect(page.locator("[data-header]")).toBeVisible();
    await expect(page.getByRole("link", { name: "Ver proyectos" })).toBeVisible();
    for (const word of await page.locator("[data-word]").all()) await expect(word).toHaveCSS("opacity", "1");
    await page.reload();
    await expect(button).toHaveAttribute("data-playing", "false");
    expect(errors).toEqual([]);
  });

  test("any key or click elsewhere also skips it", async ({ page }) => {
    await page.goto("/es");
    const button = page.getByTestId("intro-button");
    await expect(button).toHaveAttribute("data-playing", "true");
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("data-playing", "false");
  });

  test("finishes on its own and can be replayed", async ({ page }) => {
    await page.goto("/es");
    const button = page.getByTestId("intro-button");
    // "false" is also the server-rendered state, so wait for it to start before waiting for the end.
    await expect(button).toHaveAttribute("data-playing", "true");
    await expect(button).toHaveAttribute("data-playing", "false", { timeout: 15_000 });
    await expect(page.locator("[data-frame]")).toHaveCSS("opacity", "1");
    await button.click();
    await expect(button).toHaveAttribute("data-playing", "true");
  });

  test("does not run for visitors who prefer reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/es");
    await expect(page.getByTestId("intro-button")).toHaveAttribute("data-playing", "false");
    await expect(page.getByRole("img", { name: /Retrato a línea/ })).toBeVisible();
    await expect(page.getByTestId("intro-button")).toBeHidden();
  });

  test("does not run for visitors arriving at a section", async ({ page }) => {
    await page.goto("/es#contact", { waitUntil: "networkidle" });
    // "Repetir intro" is only wired once hydrated; give the effect the time it would need to start.
    await page.waitForTimeout(500);
    await expect(page.getByTestId("intro-button")).toHaveAttribute("data-playing", "false");
    await expect(page.locator("[data-header]")).toBeVisible();
  });

  test("the page is complete without JavaScript", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto("/es");
    await expect(page.getByRole("heading", { level: 1, name: "Iker Francia Bravo" })).toBeAttached();
    await expect(page.getByRole("link", { name: "Ver proyectos" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Proyectos", exact: true })).toBeVisible();
    await context.close();
  });
});

test.describe("site", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("starts light, switches to dark and remembers it", async ({ page }) => {
    await page.goto("/es");
    const html = page.locator("html");
    await expect(html).not.toHaveAttribute("data-theme", "dark");
    await page.getByTestId("theme-toggle").click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");
  });

  test("switches language and keeps the page", async ({ page }) => {
    await page.goto("/es/projects/evorift");
    await page.getByRole("link", { name: "CA", exact: true }).click();
    await expect(page).toHaveURL(/\/ca\/projects\/evorift$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ca");
    await page.getByRole("link", { name: "EN", exact: true }).click();
    await expect(page.getByRole("heading", { name: "What it does" })).toBeVisible();
  });

  test("opens a project sheet from the home page", async ({ page }) => {
    await page.goto("/es");
    await page.getByRole("link", { name: /Abrir ficha.*StackLog/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "StackLog" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Preguntar por este proyecto" })).toHaveAttribute("href", /^mailto:/);
  });

  test("offers email, copy and a CV for each language", async ({ page, context, request }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/es");
    await page.getByTestId("copy-email").click();
    await expect(page.getByTestId("copy-email")).toHaveText("Dirección copiada");
    for (const locale of ["es", "ca", "en"]) {
      const response = await request.get(`/cv/iker-francia-bravo-${locale}.pdf`);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("application/pdf");
    }
  });

  test("the background reacts to the pointer", async ({ page }) => {
    await page.goto("/es");
    const canvas = page.getByTestId("glyph-field").first();
    const before = await canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL());
    await page.mouse.move(100, 200);
    await page.mouse.move(400, 300, { steps: 10 });
    await expect.poll(() => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL())).not.toBe(before);
  });

  test("sends visitors to their language and answers 404 for unknown pages", async ({ request }) => {
    const root = await request.get("/", { maxRedirects: 0, headers: { "accept-language": "ca-ES,ca;q=0.9" } });
    expect(root.headers().location).toBe("/ca");
    expect((await request.get("/es/projects/nope")).status()).toBe(404);
    expect((await request.get("/fr")).status()).toBe(404);
  });

  test("the changing word can be paused and survives a language switch", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript(() => sessionStorage.setItem("intro-seen", "1"));
    await page.goto("/es?escritura=maquina");
    const word = page.getByTestId("rotator-word");
    await page.getByRole("button", { name: "Pausar el texto animado" }).click();
    await expect(word).toHaveText("desarrollador full-stack");
    const paused = await word.textContent();
    await page.waitForTimeout(3000);
    await expect(word).toHaveText(paused!);
    await page.getByRole("button", { name: "Reanudar el texto animado" }).click();
    await expect(word).not.toHaveText(paused!, { timeout: 8000 });
    await page.getByTestId("theme-toggle").click();
    await page.getByRole("link", { name: "CA", exact: true }).click();
    await expect(page).toHaveURL(/\/ca$/);
    await expect(word).toHaveText(/\S{4,}/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("html")).toHaveClass(/(^| )js( |$)/);
  });

  test("Escape closes the mobile menu and returns focus to its button", async ({ page, isMobile }) => {
    test.skip(!isMobile, "the menu button only exists on small screens");
    await page.goto("/es");
    const button = page.getByRole("button", { name: "Abrir menú" });
    await button.click();
    await page.getByRole("navigation").getByRole("link", { name: "Proyectos" }).focus();
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("sends the security headers", async ({ request }) => {
    const headers = (await request.get("/es")).headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  for (const path of ["/es", "/es/projects/neyvor", "/ca/cv", "/en/privacy"]) {
    for (const theme of ["light", "dark"]) {
      test(`${path} (${theme}) has no accessibility violations, errors or sideways scroll`, async ({ page }) => {
        const errors = watch(page);
        if (theme === "dark") await page.addInitScript(() => localStorage.setItem("theme", "dark"));
        await page.goto(path);
        await revealAll(page);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
        expect(await noOverflow(page)).toBeLessThanOrEqual(0);
        expect(errors).toEqual([]);
      });
    }
  }

  test("fits a 320px screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const path of ["/es", "/ca/projects/stacklog", "/en/cv"]) {
      await page.goto(path);
      expect(await noOverflow(page), path).toBeLessThanOrEqual(0);
    }
  });

  test("the mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "menu button only exists on small screens");
    await page.goto("/es");
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page.getByRole("link", { name: "Contacto" }).click();
    await expect(page.getByRole("button", { name: "Abrir menú" })).toHaveAttribute("aria-expanded", "false");
    await expect(page).toHaveURL(/#contact$/);
  });
});
