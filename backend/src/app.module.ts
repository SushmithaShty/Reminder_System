import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { RemindersModule } from './reminders/reminders.module';
import { EmailModule } from './email/email.module';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
  imports: [

  ScheduleModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGO_URI!),

    RemindersModule,
    EmailModule,
  ],
})
export class AppModule {}
