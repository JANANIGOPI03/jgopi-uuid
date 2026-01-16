import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, Role } from '../entities/user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(@InjectRepository(User) private usersRepo: Repository<User>) {}

  async onModuleInit() {
    const exists = await this.usersRepo.findOne({ where: { email: 'admin@test.com' } });
    if (!exists) {
      const user = this.usersRepo.create({
        email: 'admin@test.com',
        password: await bcrypt.hash('admin123', 10),
        role: Role.ADMIN,
        orgId: 1,
      });
      await this.usersRepo.save(user);
      console.log('Seeded ADMIN user: admin@test.com / admin123');
    }
  }

  getHello() {
    return { message: 'Hello API' };
  }
}
