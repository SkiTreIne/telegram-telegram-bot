import { Context } from 'telegraf';
import { ChannelController } from '../controllers/channelController';

const channelController = new ChannelController();

export const createPost = async (ctx: Context, text: string, media: string[]) => {
  try {
    // Create a post with the provided text and media
    await channelController.createPost(ctx, text, media);
    await ctx.reply('Пост успешно создан!');
  } catch (error) {
    console.error('Ошибка при создании поста:', error);
    await ctx.reply('Произошла ошибка при создании поста. Попробуйте еще раз.');
  }
};