import { chromium } from "playwright";
import { existsSync } from "fs";

import { logger } from "./logger";
//🦆
export async function checkAuth() {
  if (existsSync("storageState.json")) {
    logger.info("Авторизация найдена");

    return;
  }

  logger.info("Первый запуск. Нужен вход HH");

  const browser = await chromium.launch({
    headless: false,
  });

  const context = await browser.newContext();

  const page = await context.newPage();

  await page.goto("https://hh.ru");

  logger.info("Войди в HH");

  await page.waitForTimeout(120000);

  await context.storageState({
    path: "storageState.json",
  });

  logger.info("Авторизация сохранена");

  await browser.close();
}
