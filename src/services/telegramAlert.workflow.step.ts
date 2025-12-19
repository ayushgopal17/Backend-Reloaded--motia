// @ts-nocheck
import { EventConfig, Handlers } from "motia";

export const config: EventConfig = {
  type: "event",
  name: "TelegramAlertWorkflow",
  subscribes: ["telegram.poll"],
  emits: ["Notification"],
  flows: ["telegram-alert"],
};

export const handler: Handlers["TelegramAlertWorkflow"] = async (
  _input,
  { logger, emit }
) => {
  logger.info("telegram.poll received - emitting Notification");

  await emit({
    topic: "Notification",
    data: {
      id: Date.now(),
      text: "Test Telegram message",
      channel: "test-channel",
    },
  });
};
