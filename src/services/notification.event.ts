// @ts-nocheck
import { EventConfig, Handlers } from "motia";

export interface NotificationEventInput {
  id: number;
  text: string;
  channel: string;
}

export const config: EventConfig = {
  type: "event",
  name: "Notification",
  subscribes: ["Notification"],
  emits: [],
  flows: ["telegram-alert"],
};

export const handler: Handlers["Notification"] = async (input, { logger }) => {
  const { id, text, channel } = input as NotificationEventInput;

  logger.info("Notification event received", {
    id,
    text,
    channel,
  });

  // Log to console only (no external integrations yet)
  // eslint-disable-next-line no-console
  console.log(
    "[Notification] New Telegram message",
    JSON.stringify({ id, text, channel })
  );
};

