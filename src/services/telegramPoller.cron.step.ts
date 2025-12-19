// @ts-nocheck
import { CronConfig, CronHandler } from "motia";

export const config: CronConfig = {
  type: "cron",
  name: "TelegramPoller",
  cron: "*/1 * * * *",
  flows: ["telegram-alert"],
  emits: [], // 🔥 THIS LINE IS MANDATORY
};

export const handler: CronHandler = async ({ logger }) => {
  logger.info("TelegramPoller cron tick");
};
