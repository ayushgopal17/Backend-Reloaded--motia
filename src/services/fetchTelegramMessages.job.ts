// @ts-nocheck
import { JobConfig, JobHandler } from "motia";
import fetch from "node-fetch";

let lastUpdateId: number | null = null;

export const config: JobConfig = {
  type: "job",
  name: "fetchTelegramMessages",
};

export const handler: JobHandler = async () => {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const channel = process.env.TELEGRAM_CHANNEL_ID;

  if (!token || !channel) {
    throw new Error("Missing Telegram env vars");
  }

  const url = lastUpdateId
    ? `https://api.telegram.org/bot${token}/getUpdates?offset=${lastUpdateId + 1}`
    : `https://api.telegram.org/bot${token}/getUpdates`;

  const res = await fetch(url);
  const data = await res.json();

  const update = data.result?.at(-1);
  if (!update || !update.channel_post) return null;

  const msg = update.channel_post;

  // ✅ filter only your channel
  if (
    !msg.chat ||
    msg.chat.username !== channel.replace("@", "")
  ) {
    return null;
  }

  lastUpdateId = update.update_id;

  return {
    id: msg.message_id,
    text: msg.text || "",
    channel,
  };
};