// @ts-nocheck
import { CronConfig, CronHandler } from "motia";

export const config: CronConfig = {
  type: "cron",
  name: "TelegramPoller",
  // Every 30 minutes
  cron: "*/30 * * * *",
  emits: ["telegram.poll"],
  flows: ["telegram-alert"],
};

export const handler: CronHandler = async ({ logger, emit }) => {
  logger.info("telegramPoller.cron tick - emitting telegram.poll");

  // ✅ CORRECT emit
  await emit("telegram.poll");

  logger.info("telegram.poll event emitted");
};

