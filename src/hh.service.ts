import { chromium, Page } from "playwright";

import { logger } from "./logger";
import { sendTelegram, sendTelegramPhoto } from "./telegram.service";

export async function raiseResume(): Promise<boolean> {
  const browser = await chromium.launch({
    headless: false,
  });

  let page: Page | null = null;

  try {
    const context = await browser.newContext({
      storageState: "storageState.json",
    });

    page = await context.newPage();

    logger.info("Открываю резюме");

    await page.goto(process.env.HH_RESUME_URL!, {
      waitUntil: "networkidle",
    });

    logger.info("Страница резюме открыта");

    const button = page.getByRole("button", {
      name: "Поднять",
    });

    await button.waitFor({
      timeout: 10000,
    });

    await button.click();

    logger.info("Кнопка поднятия нажата");

    await sendTelegram("✅ Резюме поднято");

    return true;
  } catch (error) {
    logger.error(`Ошибка HH: ${error}`);

    const screenshot = `screenshots/error-${Date.now()}.png`;

    if (page) {
      await page.screenshot({
        path: screenshot,
        fullPage: true,
      });

      await sendTelegramPhoto(screenshot, "📸 Скриншот ошибки HH");
    }

    await sendTelegram(
      `❌ Ошибка HH:

${error}`,
    );

    return false;
  } finally {
    await browser.close();
  }
}
