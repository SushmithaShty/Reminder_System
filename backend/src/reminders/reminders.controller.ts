import { Body, Controller, Post, Get, Query } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reminder, ReminderDocument } from './reminders.model';

@Controller('reminders')
export class RemindersController {
  constructor(@InjectModel(Reminder.name) private reminderModel: Model<ReminderDocument>) {}

  @Post('create')
  async createReminder(
    @Body() body: { email: string; message: string; remindAt: string },
  ) {
    const reminder = new this.reminderModel({
      email: body.email,
      message: body.message,
      remindAt: new Date(body.remindAt),
    });
    await reminder.save();
    return { success: true, reminder };
  }

  // New endpoint to fetch reminder history
  @Get('history')
  async getReminderHistory(@Query('email') email?: string) {
    // If email query param is provided, filter reminders by email
    const filter = email ? { email } : {};
    const reminders = await this.reminderModel.find(filter).sort({ remindAt: -1 }).exec();
    return { success: true, reminders };
  }
}
