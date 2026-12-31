import { expect, test } from "@playwright/test";

test("a página principal tem título, descrição, imagens e links internos válidos", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  const response = await page.goto("/");
  expect(response.status()).toBe(200);
  await expect(page).toHaveTitle(/Bernardo/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);
  await expect(page.locator(".computer")).toHaveAttribute("alt", /\S/);

  const imagesAreLoaded = await page.locator("img").evaluateAll((images) =>
    images.every((image) => image.hasAttribute("alt") && image.complete && image.naturalWidth > 0)
  );
  expect(imagesAreLoaded).toBe(true);

  const targets = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.map((link) => link.hash.slice(1)).filter((id) => !document.getElementById(id))
  );
  expect(targets).toEqual([]);
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1366, 1920]) {
  test(`a página cabe em ${width} px e dá acesso aos projetos`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const fits = await page.evaluate(() =>
      document.documentElement.scrollWidth <= window.innerWidth
    );
    expect(fits).toBe(true);

    const nav = page.getByRole("navigation", { name: "Principal" });
    const menu = page.locator(".menu");
    if (width < 768) {
      await expect(nav).toBeHidden();
      await menu.click();
      await expect(menu).toHaveAttribute("aria-expanded", "true");
    } else {
      await expect(menu).toBeHidden();
    }

    await nav.getByRole("link", { name: "Projetos" }).click();
    await expect(page).toHaveURL(/#projetos$/);
    await expect(page.locator("#projetos")).toBeInViewport();
    if (width < 768) await expect(nav).toBeHidden();
  });
}

test("o teclado consegue abrir e fechar o menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
});
