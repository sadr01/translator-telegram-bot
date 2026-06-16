const TelegramBot = require('node-telegram-bot-api');
const dbQuery = require("./queries/query");

const { translate } = require("./functions/translate");
const { countLetters } = require("./functions/chooseLang");
const { chooseInlineMotor } = require('./functions/chooseMotor');

require("dotenv").config();
const token = process.env.TOKEN;
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, async (msg, match) => {
  const chatId = msg.chat.id;
  const isUser = await dbQuery.hasUser(chatId);
  if (!isUser) {
    dbQuery.addUser(chatId, msg.chat.first_name, msg.chat.username, "google");
    bot.sendMessage(chatId, `
      \nبه بات مترجم سریع (فارسی/انگیسی) خوش اومدی!\n
  ربات بصورت خودکار زبان متن شمارا تشخیص میدهد و متن ترجمه شده را برای شما میفرسد.`);
  }
  chooseInlineMotor(bot, chatId);
});

bot.on("callback_query", async (msg) => {
  const chatId = msg.from.id;
  let motor = "google";
  if (["google", "microsoft", "yandex"].includes(msg.data))
    motor = msg.data;
  await dbQuery.changeMotor(chatId, motor);
  bot.deleteMessage(chatId, msg.message.message_id)
});

bot.onText(/(.+)/, async (msg, match) => {
  if (!/\/(.+)/.test(match[0])) {
    const chatId = msg.chat.id;
    const text = match[0];
    const { from, to } = countLetters(text);
    const motor = await dbQuery.getMotor(chatId);
    const translated = await translate(from, to, text, motor);
    bot.sendMessage(chatId, translated.data.result);
   
  }
})

// bot.on("polling_error",(err)=>{
//   console.log("polling error: ",err);
// })
