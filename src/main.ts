import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const micro = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://rabbitmq:5672'],
      queue: 'notifications_queue',
      socketOptions:{
        reconnect: true,
        reconnectTimeInSeconds: 5
      },
    },
  });

  await app.startAllMicroservices()
  await micro.listen()

  await app.listen(3001);
}
bootstrap();