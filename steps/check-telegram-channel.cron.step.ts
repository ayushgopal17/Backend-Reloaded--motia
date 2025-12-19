import type { CronConfig, Handlers } from "motia";
import { fetchLatestMessages } from "./telegram-client";
import type { ProcessTelegramMessageInput } from "./process-telegram-message.job.step";

export const config: CronConfig = {
  type: "cron",
  name: "CheckTelegramChannel",
  // Every 30 minutes
  schedule: "*/30 * * * *",
};

export const handlers: Handlers = {
  main: async ({ logger, steps }) => {
    logger.info("Running CheckTelegramChannel cron");

    // Background job: fetch latest Telegram messages
    const messages = await fetchLatestMessages();

    if (!messages.length) {
      logger.info("No Telegram messages found in this run");
      return;
    }

    logger.info("Fetched Telegram messages", {
      count: messages.length,
    });

    // Enqueue background jobs to process each message independently
    for (const message of messages) {
      const jobInput: ProcessTelegramMessageInput = {
        id: message.id,
        text: message.text,
        date: message.date,
      };

      await steps.enqueue("ProcessTelegramMessage", jobInput);
    }
  },
};


