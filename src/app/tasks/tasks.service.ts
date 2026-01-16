import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../../entities/task.entity';
import { AuditLog } from '../../entities/audit.entity';

@Injectable()
export class TasksService {
  private async logAction(userId: number, action: string, taskId: number) {
  const log = this.auditRepo.create({
    userId,
    action,
    taskId,
    timestamp: new Date(),
  });

  await this.auditRepo.save(log);
}

  constructor(
    @InjectRepository(Task) private taskRepo: Repository<Task>,
    @InjectRepository(AuditLog) private auditRepo: Repository<AuditLog>,
  ) {}

  async createTask(data: Partial<Task>, user: any) {
  if (user.role === 'VIEWER') {
    throw new ForbiddenException('Viewers cannot create tasks');
  }

  const task = this.taskRepo.create({
    ...data,
    orgId: user.orgId,
    createdBy: user.sub,
  });

  const savedTask = await this.taskRepo.save(task);

  await this.logAction(user.sub, 'CREATE', savedTask.id);

  return savedTask;
}

  getTasks(user: any) {
    return this.taskRepo.find({
      where: { orgId: user.orgId },
    });
  }

 async updateTask(id: number, data: Partial<Task>, user: any) {
  if (user.role === 'VIEWER') {
    throw new ForbiddenException('Viewers cannot update tasks');
  }

  const task = await this.taskRepo.findOne({ where: { id } });

  if (!task || task.orgId !== user.orgId) {
    throw new ForbiddenException('Not allowed to update this task');
  }

  await this.taskRepo.update(id, data);

  await this.logAction(user.sub, 'UPDATE', id);

  return this.taskRepo.findOne({ where: { id } });
}

  async deleteTask(id: number, user: any) {
  if (user.role === 'VIEWER') {
    throw new ForbiddenException('Viewers cannot delete tasks');
  }

  const task = await this.taskRepo.findOne({ where: { id } });

  if (!task || task.orgId !== user.orgId) {
    throw new ForbiddenException('Not allowed to delete this task');
  }

  await this.taskRepo.delete(id);

  await this.logAction(user.sub, 'DELETE', id);

  return { message: 'Task deleted successfully' };
}
}
