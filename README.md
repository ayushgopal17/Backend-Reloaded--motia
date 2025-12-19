# Telegram Alert Engine 🚀

A real-time Telegram alert system built using **Motia**, showcasing unified workflows that combine cron jobs, background processing, and event-driven notifications.

---

## 🧩 Problem Statement

Important Telegram channels (news, updates, alerts) post information frequently.  
Users often miss critical updates or have to manually check channels.

**Telegram Alert Engine** solves this by:
- Periodically polling a Telegram channel
- Detecting new messages
- Triggering notifications automatically

---

## ✨ What This Project Does

- Runs a **cron job** every 30 minutes
- Fetches the latest Telegram message using the **Telegram Bot API**
- Processes the message in a **Motia workflow**
- Sends a notification via an **event-based step**
- Entire flow is visible and debuggable in the **Motia Workbench**

---

## 🛠 Tech Stack

- **Motia** – Backend workflow engine
- **Node.js (TypeScript)** – Runtime
- **Telegram Bot API** – External data source
- **Cron Jobs** – Scheduled polling
- **Event-driven architecture** – Notifications

---

## 🧠 Architecture (Motia Flow)

TelegramPoller (Cron /30 min)
↓
TelegramAlertWorkflow
↓
fetchTelegramMessages (Job)
↓
Notification (Event)




This unified flow is managed entirely by Motia.

---

## 🔥 How Motia Is Used

Motia is the core of the project:

- **CronConfig**: Schedules polling without external schedulers
- **WorkflowConfig**: Orchestrates the full data pipeline
- **JobConfig**: Handles background API calls
- **EventConfig**: Manages notification delivery
- **Workbench UI**: Visualizes and debugs the complete flow

No glue code, no manual orchestration — everything is declarative.

---

## ▶️ Demo

The Motia Workbench visually shows:
- Cron triggering the workflow
- Job execution
- Event-based notification delivery

---

## 🚀 How to Run Locally

```bash
git clone <repo-url>
cd telegram-alert-engine
npm install

Create .env file:

TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHANNEL_ID=@channelname


Run:

motia dev


Open:

http://localhost:3001/workbench