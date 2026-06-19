import "./proxy";
import "dotenv/config";

import cron from "node-cron";

import { checkAuth } from "./auth";
import { raiseResume } from "./hh.service";

import { logger } from "./logger";

async function run() {
  await checkAuth();

  async function startRaise() {
    const success = await raiseResume();

    if (!success) {
      logger.info("Повтор через 10 минут");

      setTimeout(startRaise, 10 * 60 * 1000);
    }
  }

  logger.info("Бот запущен");

  startRaise();

  cron.schedule("0 */4 * * *", () => {
    logger.info("Плановое поднятие");

    startRaise();
  });
}

run();
