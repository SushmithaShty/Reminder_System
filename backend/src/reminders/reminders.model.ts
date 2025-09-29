import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ReminderDocument = Reminder & Document;

@Schema()
export class Reminder {
  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  message: string;

  @Prop({ required: true })
  remindAt: Date;

  @Prop({ default: false })
  sent: boolean;
}

export const ReminderSchema = SchemaFactory.createForClass(Reminder);
