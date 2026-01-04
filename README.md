# Translatorbot 🤖🌍

**Translatorbot** is a simple yet powerful Telegram bot built with Node.js. It automatically translates messages you reply to into your desired language using Google Translate.

## Features ✨
- **Easy Translation**: Simply reply to any message with `/translate <lang_code>` (e.g., `/translate es`).
- **Language List**: Use `/list` to see common supported languages.
- **Help Commands**: Built-in `/help` and `/start` for easy onboarding.
- **No API Key Required**: Uses a free Google Translate library.

## Installation 🛠️

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up your Telegram Bot Token in `index.js`.
4.  Start the bot:
    ```bash
    npm start
    ```

## Technolgies 💻
-   Node.js
-   `node-telegram-bot-api`
-   `@vitalets/google-translate-api`
