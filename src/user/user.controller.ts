import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/user/auth.guard';
import { CreateUserDto } from 'src/user/dtos/createUser.dto';
import { LoginUserDto } from 'src/user/dtos/loginUser.dto';
import { UserService } from 'src/user/user.service';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}
  @Get('users')
  getUsers() {
    return this.userService.getUsers();
  }

  @Get('info')
  @UseGuards(AuthGuard)
  getInfo() {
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
