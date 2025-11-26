require('dotenv').config()
const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

// 🚨 Replace with your Telegram Bot Token:
const token = process.env.TOKEN;
const bot = new TelegramBot(token, { polling: true });

// Replace with your Emrani Hafez API token:
const API_TOKEN = process.env.API_TOKEN;
const BASE_URL = process.env.BASE_URL;

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `سلام 🌿\nمن ربات فال حافظ هستم. برای گرفتن فال، /fal را بفرستید.`
  );
});

bot.onText(/\/fal/, async (msg) => {
  const chatId = msg.chat.id;
  try {
    const response = await axios.get(`${BASE_URL}/fal`, {
      headers: { token: API_TOKEN },
    });

    const data = response.data;
    console.log('Hafez API response:', data);

    const poem = data.poem;
    const interpretation = data.interpretation;

    let message = `🌿 فال حافظ شما:\n\n${poem.trim()}`;

    if (interpretation) {
      message += `\n\n🪶 تعبیر:\n${interpretation.trim()}`;
    }

    process.once('SIGINT', () => bot.stop('SIGINT'));
    process.once('SIGTERM', () => bot.stop('SIGTERM'));
    
    bot.sendMessage(chatId, message);
  } catch (error) {
    console.error('Error fetching from Hafez API:', error.response?.data || error.message);
    bot.sendMessage(chatId, `⚠️ متاسفانه در گرفتن فال مشکلی پیش آمد. لطفاً دوباره امتحان کنید.`);
  }
});

(async () => {
    console.log('Bot started.');
})();
