import { Document } from 'mongoose';
export type ReminderDocument = Reminder & Document;
export declare class Reminder {
    email: string;
    message: string;
    remindAt: Date;
    sent: boolean;
}
export declare const ReminderSchema: import("mongoose").Schema<Reminder, import("mongoose").Model<Reminder, any, any, any, Document<unknown, any, Reminder, any, {}> & Reminder & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Reminder, Document<unknown, {}, import("mongoose").FlatRecord<Reminder>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Reminder> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
