require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const fs = require('node:fs');

const hafezData = JSON.parse(
  fs.readFileSync(__dirname + '/data/hafez_cleaned.json', 'utf8')
);

const bot = new TelegramBot(process.env.TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "سلام! برای فال حافظ، /fal رو بزن.");
});

bot.onText(/\/fal/, (msg) => {
  const idx = Math.floor(Math.random() * hafezData.length);
  const entry = hafezData[idx];

  const poem = Array.isArray(entry.poem)
    ? entry.poem.join("\n")
    : entry.poem;
  const tafsir = entry.interpretation || "";

  const reply = `🎯 ${entry.title}\n\n${poem}\n\n📜 تفسیر / معنی:\n${tafsir}`;
  bot.sendMessage(msg.chat.id, reply);
});


(async () => {
    process.once('SIGINT', () => bot.stop('SIGINT'));
    process.once('SIGTERM', () => bot.stop('SIGTERM'));
    
    console.log('Bot started.');
})();
