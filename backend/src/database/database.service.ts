import {
    Injectable,OnModuleInit,OnModuleDestroy
} from '@nestjs/common';

import {Pool} from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
     private pool: Pool;

     constructor() {
        this.pool = new Pool({
            connectionString: process.env.DATABASE_URL,
        });
     }

    async onModuleInit() {
    await this.pool.query('SELECT 1');
    console.log('PostgreSQL Connected Successfully!');
    }

    async query(sql: string, params?: any[]) {
    return this.pool.query(sql, params);
  }

   async onModuleDestroy() {
    await this.pool.end();
    console.log('PostgreSQL Connection Closed');
  }
}

