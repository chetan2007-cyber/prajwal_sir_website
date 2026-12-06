import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const VIEWPORTS = [360, 768, 1440] as const;

const CORE_ROUTES = [
  "/",
  "/about",
  "/services",
  "/how-it-works",
  "/request-session",
  "/faq",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/signup",
  "/login",
  "/forgot-password",
];

test.describe("Responsive layout, safety notices, and interactive flows", () => {
  for (const width of VIEWPORTS) {
    test(`zero horizontal overflow at ${width}px on key pages`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 850 });
      for (const route of ["/", "/services", "/request-session", "/privacy-policy"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth + 1;
        });
        expect(overflow, `Overflow detected on ${route} at ${width}px`).toBe(
          false
        );
      }
    });
  }

  test("renders Tele-MANAS 14416 notice, soundscape controls, and breathing exercise", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByText(/Tele-MANAS 14416/i).first()).toBeVisible();

    const quietBtn = page.getByRole("button", { name: "Enter quietly" });
    if (await quietBtn.isVisible()) {
      await quietBtn.click();
    }
    await expect(
      page.getByRole("button", { name: /ambient forest sound/i })
    ).toBeVisible();

    const breatheBtn = page.getByRole("button", { name: "Begin" });
    await breatheBtn.click();
    await expect(page.getByText(/Breathe in slowly|Rest softly|Breathe out/i)).toBeVisible();
  });

  test("validates and submits /request-session form", async ({ page }) => {
    await page.goto("/request-session");
    await page.getByRole("button", { name: "Send session request" }).click();
    await expect(
      page.getByText("Please share your name (at least 2 characters).")
    ).toBeVisible();

    await page.getByLabel("Full name").fill("Meera Nair");
    await page.getByLabel("Email address").fill("meera@example.com");
    await page.getByLabel("Preferred days & time window").fill("Weekday mornings IST");
    await page
      .getByLabel("Brief note on what brings you here")
      .fill("Looking for a calm first online consultation.");
    await page.getByLabel(/18 years of age or older/i).check();
    await page.getByLabel(/Privacy Policy/i).check();
    await page.getByLabel(/not an emergency service/i).check();

    await page.getByRole("button", { name: "Send session request" }).click();
    await expect(
      page.getByRole("heading", { name: "Your request has been received" })
    ).toBeVisible();
  });

  test("blocks unauthenticated mutations & private reads on protected APIs", async ({
    request,
  }) => {
    const getReqs = await request.get("/api/session-requests");
    expect([401, 503]).toContain(getReqs.status());

    const patchAdmin = await request.patch(
      "/api/admin/session-requests/11111111-1111-1111-1111-111111111111",
      { data: { status: "scheduled" } }
    );
    expect([401, 503]).toContain(patchAdmin.status());

    const deleteAcct = await request.delete("/api/account");
    expect([401, 503]).toContain(deleteAcct.status());
  });

  test("all public and auth routes respond cleanly with HTTP 200", async ({
    page,
  }) => {
    for (const route of CORE_ROUTES) {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
    }
  });
});

test.describe("Accessibility (axe WCAG 2.1 AA)", () => {
  for (const route of ["/", "/about", "/services", "/request-session", "/privacy-policy", "/login", "/signup"]) {
    test(`no critical or serious axe violations on ${route}`, async ({
      page,
    }) => {
      await page.goto(route, { waitUntil: "networkidle" });
      // Dismiss optional sound card if visible so floating overlay doesn't confuse region checks
      const quietBtn = page.getByRole("button", { name: "Enter quietly" });
      if (await quietBtn.isVisible()) {
        await quietBtn.click();
      }
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
