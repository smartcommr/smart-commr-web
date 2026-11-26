import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/", "/about", "/framework", "/get-started", "/download", "/support", "/contribute", "/releases", "/privacy", "/terms", "/academy", "/academy/manual", "/guides", "/guides/field-app", "/guides/troubleshooting"];

for (const path of pages) {
  test(`${path} loads, fits the screen, and has no serious accessibility issues`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();

    // Scroll through so scroll-triggered reveals finish before checking contrast.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
    });
    await page.waitForTimeout(900);

    // Scroll-in content must end up visible, including for visitors who ask for reduced motion.
    const hidden = await page.evaluate(() => [...document.querySelectorAll("main [style*='opacity']")].filter((el) => getComputedStyle(el).opacity === "0" && !el.closest("[aria-hidden='true']")).length);
    expect(hidden, "content left invisible").toBe(0);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "horizontal scroll").toBeLessThanOrEqual(0);

    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).exclude("iframe").analyze();
    const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("contact form builds a mailto link", async ({ page }) => {
  await page.goto("/support");
  await page.getByLabel("Name").fill("Amina Sale");
  await page.getByLabel("Message").fill("Sync fails on one phone.");
  await page.getByRole("button", { name: "Send message" }).click();
  const href = await page.locator("form[data-mailto]").getAttribute("data-mailto");
  expect(href).toMatch(/^mailto:/);
  expect(decodeURIComponent(href ?? "")).toContain("from Amina Sale");
});
