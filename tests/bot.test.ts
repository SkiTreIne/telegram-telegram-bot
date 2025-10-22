import { Telegraf } from 'telegraf';
import { createPost } from '../src/commands/post';
import { ChannelController } from '../src/controllers/channelController';

const bot = new Telegraf(process.env.BOT_TOKEN);
const channelController = new ChannelController();

describe('Telegram Bot', () => {
  beforeAll(() => {
    // Setup code if needed
  });

  afterAll(() => {
    // Cleanup code if needed
  });

  test('should create a post in the channel', async () => {
    const postText = 'Hello, this is a test post!';
    const mediaFile = 'path/to/media.jpg'; // Replace with actual media path

    const response = await createPost(postText, mediaFile);
    expect(response).toBeTruthy();
    expect(response).toHaveProperty('message_id');
  });

  test('should handle command to create post', async () => {
    const ctx = {
      reply: jest.fn(),
      message: {
        text: '/createPost Hello, this is a command test!',
      },
    };

    await bot.handleUpdate(ctx);
    expect(ctx.reply).toHaveBeenCalledWith('Post created successfully!');
  });

  // Additional tests can be added here
});