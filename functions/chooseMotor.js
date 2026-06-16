exports.chooseInlineMotor = (bot, chatId) => {
  const inline_keyboard = {
    reply_markup: {
      inline_keyboard: [
        [{ text: "GOOGLE", callback_data: "google" }],
        [{ text: "YANDEX", callback_data: "yandex" }],
        [{ text: "MICROSOFT", callback_data: "microsoft" }],
      ]
    }
  }
  bot.sendMessage(chatId, "لطفا موتور مترجم خود را انتخاب کنید.", inline_keyboard);
}