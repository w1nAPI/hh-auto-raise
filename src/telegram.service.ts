import fs from "fs";
import "dotenv/config";
import { logger } from "./logger";

export async function sendTelegram(message: string) {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          chat_id: process.env.CHAT_ID,

          text: message,
        }),
      },
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    logger.info("Telegram сообщение отправлено");
  } catch (error) {
    logger.error(`Telegram ошибка ${error}`);
  }
}

export async function sendTelegramPhoto(photoPath: string, caption: string) {
  try {
    const form = new FormData();

    form.append("chat_id", process.env.CHAT_ID!);

    form.append("caption", caption);

    const file = new Blob([fs.readFileSync(photoPath)]);

    form.append("photo", file);

    await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendPhoto`,

      {
        method: "POST",
        body: form,
      },
    );

    logger.info("Фото отправлено в Telegram");
  } catch (error) {
    logger.error(`Ошибка отправки фото ${error}`);
  }
}
