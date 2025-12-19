/**
 * Event-style notification abstraction.
 *
 * For now this just logs, but the shape is ready to be wired
 * into email, webhooks, Slack, etc.
 */

export interface TelegramNotificationEvent {
  type: "telegram.notification.created";
  payload: {
    messageId: number;
    text?: string;
    date: number;
  };
}

export async function emitNotificationEvent(
  event: TelegramNotificationEvent,
  logger: { info: (msg: string, meta?: any) => void }
): Promise<void> {
  logger.info("Telegram notification event", event);
}


