import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from 'apps/project-user-backend/src/user/user.controller';
import { UserEntity } from 'apps/project-user-backend/src/user/user.entity';
import { UserService } from 'apps/project-user-backend/src/user/user.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
