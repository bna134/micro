import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AppService {
  constructor(
    @Inject('NOTIFICATIONS_SERVICE') private client: ClientProxy,
  ) {}

  async sendNotification() {
    await this.client.connect();
    console.log('second')
    await this.client.emit('send-notification', JSON.stringify({data: '123'})).toPromise();
  }
}