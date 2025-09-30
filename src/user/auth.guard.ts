import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { UserEntity } from 'src/user/user.entity';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    console.log(request.body.username);

    return false;
  }
}
