export class TelegramService {
    private bot: any; // Здесь должен быть тип вашего бота, например, Telegraf или другой

    constructor(botInstance: any) {
        this.bot = botInstance;
    }

    async sendMessage(chatId: string, text: string): Promise<void> {
        try {
            await this.bot.telegram.sendMessage(chatId, text);
        } catch (error) {
            console.error('Ошибка при отправке сообщения:', error);
        }
    }

    async sendPhoto(chatId: string, photo: string, caption?: string): Promise<void> {
        try {
            await this.bot.telegram.sendPhoto(chatId, photo, { caption });
        } catch (error) {
            console.error('Ошибка при отправке фотографии:', error);
        }
    }

    async sendMessageWithButtons(chatId: string, text: string, buttons: Array<{ text: string, callback_data: string }>): Promise<void> {
        const markup = {
            reply_markup: {
                inline_keyboard: buttons.map(button => [{ text: button.text, callback_data: button.callback_data }])
            }
        };

        try {
            await this.bot.telegram.sendMessage(chatId, text, markup);
        } catch (error) {
            console.error('Ошибка при отправке сообщения с кнопками:', error);
        }
    }
}