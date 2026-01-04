const TelegramBot = require('node-telegram-bot-api');
const { translate } = require('@vitalets/google-translate-api');

const token = 'YOUR-TOKEN';
const bot = new TelegramBot(token, { polling: true });

// Matches "/translate [whatever]"
bot.onText(/^\/translate\s*(.+)?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const targetLang = match[1] ? match[1].trim() : 'en'; // Default to english if no lang provided, though user prompt implied lang is in command

  if (!msg.reply_to_message || !msg.reply_to_message.text)
    return;

  const textToTranslate = msg.reply_to_message.text;

  try {
    const res = await translate(textToTranslate, { to: targetLang });
    bot.sendMessage(chatId, res.text);
  } catch (error) {
    console.error('Translation error:', error);
    bot.sendMessage(chatId, `Error translating message depending on the language code provided or API availability. Details: ${error.message}`);
  }
});

// Matches "/start" or "/help"
bot.onText(/^\/(start|help)/, (msg) => {
  const chatId = msg.chat.id;
  const helpMessage = 
    `👋 Welcome to *Translatorbot*!\n\n` +
    `I can translate your messages to any language supported by Google Translate.\n\n` +
    `*Usage:*\n` +
    `1.  Reply to a message you want to translate.\n` +
    `2.  Type \`/translate <language_code>\` (e.g., \`/translate es\` for Spanish, \`/translate en\` for English).\n\n` +
    `*Examples:*\n` +
    `•   Reply with \`/translate fr\` to translate to French.\n` +
    `•   Reply with \`/translate ja\` to translate to Japanese.`;

  bot.sendMessage(chatId, helpMessage, { parse_mode: 'Markdown' });
});

// Matches "/list"
bot.onText(/^\/list/, (msg) => {
  const chatId = msg.chat.id;
  const listMessage = 
    `🌍 *Common Supported Languages* 🌍\n\n` +
    `•   🇺🇸 English: \`en\`\n` +
    `•   🇪🇸 Spanish: \`es\`\n` +
    `•   🇫🇷 French: \`fr\`\n` +
    `•   🇩🇪 German: \`de\`\n` +
    `•   🇮🇹 Italian: \`it\`\n` +
    `•   🇵🇹 Portuguese: \`pt\`\n` +
    `•   🇷🇺 Russian: \`ru\`\n` +
    `•   🇯🇵 Japanese: \`ja\`\n` +
    `•   🇨🇳 Chinese (Simplified): \`zh-cn\`\n` +
    `•   🇸🇦 Arabic: \`ar\`\n\n` +
    `_This is just a small selection. Many more ISO 639-1 codes are supported!_`;

  bot.sendMessage(chatId, listMessage, { parse_mode: 'Markdown' });
});

console.log('Bot is running...');
