import { NestFactory } from '@nestjs/core';
import { NoteModule } from './note.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  console.log('3001');
  const app = await NestFactory.create(NoteModule);
  await app.listen(process.env.port ?? 3001);

  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      // transfer protocol, username, passport, ip/port
      urls: ['amqp://guest:guest@localhost:5672'],
      queue: 'note_queue',
      // retains queue after terminatation
      queueOptions: {
        durable: true,
      },
    },
  });

  await app.startAllMicroservices();
}
bootstrap();
