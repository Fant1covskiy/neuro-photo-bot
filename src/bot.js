require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);
const MINI_APP_URL = 'https://neuro-photo-miniapp.vercel.app/'; // Вставьте URL вашего фронтенда

bot.start(async (ctx) => {
  await ctx.reply(
    `🎨 Привет, ${ctx.from.first_name}!\n\n` +
    `Я НейроФото - бот для создания уникальных фотографий с помощью ИИ!\n\n` +
    `Нажмите кнопку ниже, чтобы начать:`,
    Markup.inlineKeyboard([
      [Markup.button.webApp('🚀 Открыть приложение', MINI_APP_URL)]
    ])
  );
});

bot.launch().then(() => {
  console.log('🤖 Бот запущен с Mini App!');
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
