import { Context, NextFunction } from 'telegraf';

export function authMiddleware(ctx: Context, next: NextFunction) {
    const userId = ctx.from?.id;

    // Здесь вы можете добавить логику для проверки доступа пользователя
    const authorizedUsers = [123456789, 987654321]; // Замените на реальные ID пользователей

    if (userId && authorizedUsers.includes(userId)) {
        return next();
    } else {
        ctx.reply('У вас нет доступа к этой команде.');
    }
}