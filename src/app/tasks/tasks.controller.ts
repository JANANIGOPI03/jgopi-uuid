import { Controller, Post, Get, Put, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtGuard } from '../auth/jwt.guard';

@Controller('tasks')
@UseGuards(JwtGuard)
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  create(@Body() body: any, @Req() req: any) {
    return this.tasksService.createTask(body, req.user);
  }

  @Get()
  getAll(@Req() req: any) {
    return this.tasksService.getTasks(req.user);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() body: any,
    @Req() req: any,
  ) {
    return this.tasksService.updateTask(Number(id), body, req.user);
  }

  @Delete(':id')
  delete(
    @Param('id') id: number,
    @Req() req: any,
  ) {
    return this.tasksService.deleteTask(Number(id), req.user);
  }
}
