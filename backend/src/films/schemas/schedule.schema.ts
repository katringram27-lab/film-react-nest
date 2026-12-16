import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Schedule {
  @Prop()
  id: string;
  @Prop()
  daytime: Date;
  @Prop()
  hall: number;
  @Prop()
  rows: number;
  @Prop()
  seats: number;
  @Prop()
  price: number;
  @Prop()
  taken: string[];
}
export const ScheduleSchema = SchemaFactory.createForClass(Schedule);
