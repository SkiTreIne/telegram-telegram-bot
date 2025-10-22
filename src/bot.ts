import { Telegraf } from 'telegraf';
import { createPost } from './commands/post';
import { ChannelController } from './controllers/channelController';
import { TelegramService } from './services/telegramService';
import { MediaService } from './services/mediaService';
import { authMiddleware } from './middlewares/auth';
import { config } from './config';

const bot = new Telegraf(config.BOT_TOKEN);
const channelController = new ChannelController(new TelegramService(), new MediaService());

bot.use(authMiddleware);

bot.command('post', async (ctx) => {
  await createPost(ctx, channelController);
});

bot.launch().then(() => {
  console.log('Бот запущен и готов к работе!');
}).catch(err => {
  console.error('Ошибка при запуске бота:', err);
});