import { Model } from 'mongoose';
import { Reminder, ReminderDocument } from './reminders.model';
export declare class RemindersController {
    private reminderModel;
    constructor(reminderModel: Model<ReminderDocument>);
    createReminder(body: {
        email: string;
        message: string;
        remindAt: string;
    }): Promise<{
        success: boolean;
        reminder: import("mongoose").Document<unknown, {}, ReminderDocument, {}, {}> & Reminder & import("mongoose").Document<unknown, any, any, Record<string, any>, {}> & Required<{
            _id: unknown;
        }> & {
            __v: number;
        };
    }>;
    getReminderHistory(email?: string): Promise<{
        success: boolean;
        reminders: (import("mongoose").Document<unknown, {}, ReminderDocument, {}, {}> & Reminder & import("mongoose").Document<unknown, any, any, Record<string, any>, {}> & Required<{
            _id: unknown;
        }> & {
            __v: number;
        })[];
    }>;
}
