import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NOTE_SERVICE_RABBITMQ } from 'apps/project-user-backend/src/constants';
import { UserController } from 'apps/project-user-backend/src/user/user.controller';
import { UserEntity } from 'apps/project-user-backend/src/user/user.entity';
import { UserService } from 'apps/project-user-backend/src/user/user.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]),
    ClientsModule.register([
      {
        name: NOTE_SERVICE_RABBITMQ,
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
      },
    ]),
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
