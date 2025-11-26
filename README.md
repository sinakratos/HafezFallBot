# 🌿 Hafez Telegram Bot

A simple Telegram bot that provides **Fal-e Hafez (Hafez poems)** along with their **interpretations** using the **Emrani Hafez API**.  
Built with **Node.js**, **Axios**, and **node-telegram-bot-api**.

---

## ✨ Features

- ✅ `/start` – Starts the bot and shows a welcome message  
- ✅ `/fal` – Returns a random Hafez poem with its interpretation  
- ✅ Uses environment variables for secure configuration  
- ✅ Graceful shutdown on server stop  

---

## ⚙️ Requirements

- Node.js (version **18 or higher** recommended)
- npm
- Telegram Bot Token (from **BotFather**)
- Emrani Hafez API Token

---

## 📦 Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/hafez-telegram-bot.git
cd hafez-telegram-bot

npm install

TOKEN=YOUR_TELEGRAM_BOT_TOKEN
API_TOKEN=YOUR_HAFEZ_API_TOKEN
BASE_URL=https://hafezapi.emrani.net/api

node bot.js

/start
/fal

hafez-telegram-bot/
│
├── bot.js
├── package.json
├── .env
└── README.md
