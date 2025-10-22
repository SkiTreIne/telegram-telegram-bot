export const config = {
  telegramToken: process.env.TELEGRAM_TOKEN || '',
  channelId: process.env.CHANNEL_ID || '',
  apiUrl: 'https://api.telegram.org/bot',
  mediaUploadUrl: 'https://api.telegram.org/file/bot',
};