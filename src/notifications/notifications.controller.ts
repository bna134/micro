import { Controller } from '@nestjs/common';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { NotificationsService } from './notifications.service';
import { uuid } from 'uuidv4';

@Controller()
export class NotificationsController {
  constructor(
    private readonly app: NotificationsService,
  ) {}

  @EventPattern('send-notification')
  async sendNotification(@Payload() data: any, @Ctx() context: RmqContext) {
        const channel = context.getChannelRef();
        const message = context.getMessage();
        try{
            await this.app.sendNotification({id: uuid(), data});
            channel.ack(message);
            console.log('succesfull')
        } catch(error) {
            channel.nack(message, false, true)
            console.log('not succesfull')
        }
    }
}
