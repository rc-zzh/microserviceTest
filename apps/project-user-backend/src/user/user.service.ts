import { HttpException, HttpStatus, Injectable, Req } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'apps/project-user-backend/src/user/dtos/createUser.dto';
import { LoginUserDto } from 'apps/project-user-backend/src/user/dtos/loginUser.dto';
import { UserEntity } from 'apps/project-user-backend/src/user/user.entity';
import { Repository } from 'typeorm';
import { compare } from 'bcrypt';
import { sign } from 'jsonwebtoken';
import { UpdateUserDto } from 'apps/project-user-backend/src/user/dtos/updateUser.dto';

@Injectable()
export class UserService {
  @InjectRepository(UserEntity)
  private readonly userRepository: Repository<UserEntity>;
  getUsers() {
    return 'all users';
  }

  async createUser(createUserDto: CreateUserDto) {
    // check if email and username is already used
    const userEmail = await this.userRepository.findOne({
      where: {
        email: createUserDto.email,
      },
    });

    const username = await this.userRepository.findOne({
      where: {
        username: createUserDto.username,
      },
    });

    if (username) {
      throw new HttpException(
        'Username is already in use',
        HttpStatus.UNPROCESSABLE_ENTITY,
      );
    }

    if (userEmail) {
      throw new HttpException(
        'Email is already in use',
        HttpStatus.UNPROCESSABLE_ENTITY,
      );
    }
    const createdUser = new UserEntity();
    Object.assign(createdUser, createUserDto);
    return await this.userRepository.save(createdUser);
  }

  async loginUser(loginUserDto: LoginUserDto) {
    // check if user exist by email
    const user = await this.userRepository.findOne({
      where: {
        email: loginUserDto.email,
      },
    });

    if (!user) {
      throw new HttpException(
        'Wrong Email or Password',
        HttpStatus.UNAUTHORIZED,
      );
    }

    // comparing passwords
    const matchedPassword = await compare(loginUserDto.password, user.password);

    if (!matchedPassword) {
      throw new HttpException(
        'Wrong Email or Password',
        HttpStatus.UNAUTHORIZED,
      );
    }

    const token = this.generateToken(user);

    return token;
  }

  async updateUser(updateUserDto: UpdateUserDto, id: number) {
    const user = await this.findById(id);
    Object.assign(user, updateUserDto);
    return await this.userRepository.save(user);
  }

  getInfo() {
    return 'info';
  }

  async findById(userId: number): Promise<UserEntity> {
    const user = await this.userRepository.findOne({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new HttpException(
        `User with ${userId} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    return user;
  }

  generateToken(user: UserEntity) {
    return sign(
      {
        id: user.id,
        username: user.username,
        email: user.email,
      },
      process.env.JWT_SECRET,
    );
  }
}
