import type { JobConfig, Handlers } from "motia";
import { hasSeenMessage, markMessageSeen } from "./telegram-dedupe.store";
import { emitNotificationEvent } from "./notify-event.step";

export interface ProcessTelegramMessageInput {
  id: number;
  text?: string;
  date: number;
}

export const config: JobConfig<ProcessTelegramMessageInput> = {
  type: "job",
  name: "ProcessTelegramMessage",
};

export const handlers: Handlers<ProcessTelegramMessageInput> = {
  main: async ({ input, logger }) => {
    const { id, text, date } = input;

    // Step: duplicate check
    if (hasSeenMessage(id)) {
      logger.info("Skipping duplicate Telegram message", { id });
      return;
    }

    markMessageSeen(id);

    // Step: event-based notification (log-only for now)
    await emitNotificationEvent(
      {
        type: "telegram.notification.created",
        payload: { messageId: id, text, date },
      },
      logger
    );

    logger.info("Processed new Telegram message", {
      id,
      text,
      date,
    });
  },
};


