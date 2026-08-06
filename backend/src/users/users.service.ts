import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UserRole } from './user-role.enum';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    private readonly config: ConfigService,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    const email = this.config.get<string>('ADMIN_EMAIL');
    const password = this.config.get<string>('ADMIN_PASSWORD');

    if (!email || !password) {
      return;
    }

    const existing = await this.usersRepository.findOne({ where: { email } });

    if (existing) {
      return;
    }

    await this.usersRepository.save(
      this.usersRepository.create({
        email,
        passwordHash: await bcrypt.hash(password, 12),
        role: UserRole.Admin,
      }),
    );
  }

  findByEmail(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }
}
