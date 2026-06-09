import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SkillsModule } from './skills/skills.module';
import { User } from './users/entities/user.entity';
import { Skill } from './skills/entities/skill.entity';

@Module({
  imports: [
    // Load environment variables secara global
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Konfigurasi TypeORM dengan MySQL menggunakan env variables
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT ?? '3306', 10) || 3306,
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_DATABASE || 'skillup_web',
      entities: [User, Skill],
      // synchronize: true hanya untuk development
      // Di production gunakan migrations
      synchronize: true,
    }),

    AuthModule,
    UsersModule,
    SkillsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
