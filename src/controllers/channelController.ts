class ChannelController {
    constructor(private telegramService: TelegramService, private mediaService: MediaService) {}

    async createPost(channelId: string, text: string, mediaFiles: Array<string>) {
        try {
            // Upload media files if any
            if (mediaFiles.length > 0) {
                const mediaIds = await this.mediaService.uploadMedia(mediaFiles);
                await this.telegramService.sendMessage(channelId, text, mediaIds);
            } else {
                await this.telegramService.sendMessage(channelId, text);
            }
        } catch (error) {
            console.error('Error creating post:', error);
        }
    }

    async uploadMedia(channelId: string, mediaFiles: Array<string>) {
        try {
            const mediaIds = await this.mediaService.uploadMedia(mediaFiles);
            return mediaIds;
        } catch (error) {
            console.error('Error uploading media:', error);
            throw error;
        }
    }
}

export default ChannelController;