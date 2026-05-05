import { Injectable } from '@nestjs/common';
const TelegramBot = require('node-telegram-bot-api');

@Injectable()
export class NotificationsService {
    async sendNotification(data: any) {
        //не отправляется, тк пишет, локально нельзя, поэтому просто оставила код(ещлут и чат айди взяла свои)
        const token = '8674761349:AAHofv3o20s5RqdVZQ0S8H2hcQDHouuq_NI';
        const bot = new TelegramBot(token, {polling: true});
        const chatId = '1134607019'; 
        bot.sendMessage(chatId, `${data}`);
    }
}
