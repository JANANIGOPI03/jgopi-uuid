import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtGuard } from './auth/jwt.guard';

@Controller()
export class AppController {
  @UseGuards(JwtGuard)
  @Get()
  hello() {
    return { message: 'Hello API' };
  }
}
