/**
 * One scenario per clip. Each scenario drives the published app in a real
 * browser; the capture script records the window, so the clip shows the same
 * page a visitor gets.
 *
 * Keep a scenario between 10 and 16 seconds: a few seconds to read the screen,
 * one or two deliberate actions, and a pause on the result. Selectors should be
 * stable text or ids; the goal is a readable demo, not a full test suite.
 */

export const scenarios = [
  {
    slug: "type-rush",
    title: "Type Rush でお題を入力して判定するまで",
    caption: "お題をローマ字で入力し、Enter で判定するまで",
    duration: 14,
    run: async (page) => {
      await page.getByRole("button", { name: /スタート/ }).click();
      // 3-2-1 countdown; the answer field mounts when it ends.
      await page.waitForTimeout(3800);
      const romaji = await page.evaluate(
        () =>
          document.querySelector('[data-testid="romaji-guide"]')?.textContent?.trim() ??
          "",
      );
      if (!romaji) throw new Error("romaji guide not found");
      const input = page.locator("textarea, input").first();
      if ((await input.count()) > 0) {
        await input.scrollIntoViewIfNeeded();
        await input.click();
        await page.waitForTimeout(500);
      }
      await page.keyboard.type(romaji, { delay: 80 });
      await page.waitForTimeout(600);
      await page.keyboard.press("Enter");
      await page.waitForTimeout(4600);
    },
  },
  {
    slug: "ui-rush",
    title: "UI Rush で操作できるデモを見て答えるまで",
    caption: "操作できるデモを見て、4択に答えて解説を読むまで",
    duration: 15,
    run: async (page) => {
      await page.getByRole("button", { name: /クイズを始める/ }).click();
      await page.waitForTimeout(2200);
      const panel = await page.getByText("操作できるデモ").first().boundingBox();
      if (panel) {
        const x = panel.x + 200;
        const y = panel.y + 120;
        await page.mouse.move(x, y);
        await page.waitForTimeout(500);
        // Most questions reveal their interaction on right click.
        await page.mouse.click(x, y, { button: "right" });
        await page.waitForTimeout(900);
      }
      await page.getByRole("button", { name: /^1\. / }).first().click();
      await page.waitForTimeout(2800);
      const next = page.getByRole("button", { name: /次の問題へ/ });
      if ((await next.count()) > 0) {
        await next.first().click();
        await page.waitForTimeout(2200);
      }
    },
  },
  {
    slug: "query-rush",
    title: "Query Rush で絞り込み前後の表から WHERE を当てるまで",
    caption: "絞り込み前後の表を比べ、WHERE を選ぶまで",
    duration: 14,
    run: async (page) => {
      await page.locator("#start-btn").click();
      await page.waitForTimeout(3200);
      const table = await page.locator("table").first().boundingBox();
      if (table) {
        await page.mouse.move(table.x + table.width * 0.4, table.y + table.height * 0.5);
        await page.waitForTimeout(900);
      }
      await page.locator("button.choice").first().click();
      await page.waitForTimeout(3900);
    },
  },
  {
    slug: "security-visualizer",
    title: "Security Visualizer で XSS の流れを図解でたどる",
    caption: "XSS の教材で、攻撃の流れを図解アニメーションでたどるまで",
    duration: 15,
    run: async (page) => {
      await page
        .locator("a.index__link", { hasText: "クロスサイトスクリプティング" })
        .first()
        .click();
      await page.waitForTimeout(1500);
      await page.getByRole("button", { name: "再生", exact: true }).click();
      await page.waitForTimeout(4200);
      await page
        .getByRole("button", { name: /03 標的サイトを開く/ })
        .first()
        .click();
      await page.waitForTimeout(2600);
    },
  },
];
