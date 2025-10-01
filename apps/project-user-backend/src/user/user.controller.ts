import { Body, Controller, Get, Inject, Post, UseGuards } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { NOTE_SERVICE_RABBITMQ } from 'apps/project-user-backend/src/constants';
import { AuthGuard } from 'apps/project-user-backend/src/user/auth.guard';
import { CreateUserDto } from 'apps/project-user-backend/src/user/dtos/createUser.dto';
import { LoginUserDto } from 'apps/project-user-backend/src/user/dtos/loginUser.dto';
import { UserService } from 'apps/project-user-backend/src/user/user.service';

@Controller('user')
export class UserController {
  constructor(
    private userService: UserService,
    @Inject(NOTE_SERVICE_RABBITMQ) private readonly client: ClientProxy,
  ) {}

  @Get('users')
  getUsers() {
    return this.userService.getUsers();
  }

  @Get('info')
  @UseGuards(AuthGuard)
  getInfo() {
    this.client.emit('note-retrieve', 'give me all the notes');
    return this.userService.getInfo();
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }

  @Post('login')
  loginUser(@Body() loginUserDto: LoginUserDto) {
    return this.userService.loginUser(loginUserDto);
  }
}
