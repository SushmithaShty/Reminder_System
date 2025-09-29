import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reminder, ReminderDocument } from './reminders.model';
import { EmailService } from '../email/email.service';

@Injectable()
export class RemindersScheduler {
  constructor(
    @InjectModel(Reminder.name) private reminderModel: Model<ReminderDocument>,
    private readonly emailService: EmailService,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron() {
    const now = new Date();
    const reminders = await this.reminderModel.find({
      remindAt: { $lte: now },
      sent: false,
    });

    for (const reminder of reminders) {
      await this.emailService.sendEmail(
        reminder.email, // now represents email
        'Reminder Notification',
        reminder.message,
      );
      reminder.sent = true;
      await reminder.save();
    }
  }
}
