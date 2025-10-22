export class MediaService {
    private apiUrl: string;

    constructor(apiUrl: string) {
        this.apiUrl = apiUrl;
    }

    async uploadPhoto(photoPath: string, chatId: string): Promise<string> {
        // Логика загрузки фотографии в канал
        // Здесь будет код для взаимодействия с Telegram API для загрузки фотографии
        // Возвращает URL загруженной фотографии или сообщение об ошибке
    }

    async uploadVideo(videoPath: string, chatId: string): Promise<string> {
        // Логика загрузки видео в канал
        // Здесь будет код для взаимодействия с Telegram API для загрузки видео
        // Возвращает URL загруженного видео или сообщение об ошибке
    }

    async sendMessageWithMedia(chatId: string, text: string, mediaUrls: string[]): Promise<void> {
        // Логика отправки сообщения с медиа в канал
        // Здесь будет код для взаимодействия с Telegram API для отправки сообщения с медиа
    }
}