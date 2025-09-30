import { Controller, Get } from '@nestjs/common';
import { UserService } from 'src/user/user.service';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}
  @Get('users')
  getUsers() {
    return this.userService.getUsers();
  }
}
