import { DataSource } from 'typeorm';
import { User } from './entities/user.entity';
import { Task } from './entities/task.entity';
import { Organization } from './entities/org.entity';
import { AuditLog } from './entities/audit.entity';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'db.sqlite',
  synchronize: true,
  entities: [User, Task, Organization, AuditLog],
});

