// @ts-nocheck
import { WorkflowConfig, WorkflowHandler } from "motia";

export const config: WorkflowConfig = {
  type: "workflow",
  name: "telegram-alert-workflow",
  trigger: {
    event: "telegram.poll",
  },
  steps: [
    {
      type: "job",
      name: "fetchTelegramMessages", // 👈 THIS IS MISSING LINK
      as: "telegramMessage",
    },
    {
      type: "event",
      name: "Notification",
      input: ({ telegramMessage }) => telegramMessage,
    },
  ],
};

export const handler: WorkflowHandler = async () => {};