import { Injectable, Req } from '@nestjs/common';

@Injectable()
export class UserService {
  getUsers() {
    return 'all users';
  }

  createUser(createUserDto) {
    return createUserDto;
  }
}
