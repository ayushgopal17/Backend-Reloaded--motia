/**
 * Lightweight Telegram client for polling channel updates.
 *
 * This is intentionally minimal and log-focused for now.
 * Replace or extend with official Telegram Bot API client as needed.
 */

export interface TelegramMessage {
  id: number;
  date: number;
  text?: string;
  raw: unknown;
}

const TELEGRAM_API_BASE = "https://api.telegram.org";

function getBotToken(): string {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    throw new Error("TELEGRAM_BOT_TOKEN is not set");
  }
  return token;
}

/**
 * Fetches the latest messages for the bot via getUpdates.
 *
 * NOTE:
 * - This is a simple polling approach and may need to be tuned
 *   for your production usage.
 * - You can replace this with channel-specific APIs if required.
 */
export async function fetchLatestMessages(): Promise<TelegramMessage[]> {
  const token = getBotToken();
  const url = `${TELEGRAM_API_BASE}/bot${token}/getUpdates`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Telegram getUpdates failed with status ${res.status}`);
  }

  const data: any = await res.json();

  if (!data.ok || !Array.isArray(data.result)) {
    return [];
  }

  const messages: TelegramMessage[] = [];

  for (const update of data.result) {
    const msg = update.message ?? update.channel_post;
    if (!msg) continue;

    messages.push({
      id: msg.message_id,
      date: msg.date,
      text: msg.text,
      raw: msg,
    });
  }

  return messages;
}


