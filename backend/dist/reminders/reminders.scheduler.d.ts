import { Model } from 'mongoose';
import { ReminderDocument } from './reminders.model';
import { EmailService } from '../email/email.service';
export declare class RemindersScheduler {
    private reminderModel;
    private readonly emailService;
    constructor(reminderModel: Model<ReminderDocument>, emailService: EmailService);
    handleCron(): Promise<void>;
}
