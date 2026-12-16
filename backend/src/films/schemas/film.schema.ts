import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ScheduleSchema, Schedule } from './schedule.schema';

@Schema()
export class Film {
  @Prop({ unique: true })
  id: string;
  @Prop()
  rating: number;
  @Prop()
  director: string;
  @Prop()
  tags: string[];
  @Prop()
  title: string;
  @Prop()
  about: string;
  @Prop()
  description: string;
  @Prop()
  image: string;
  @Prop()
  cover: string;
  @Prop({ type: [ScheduleSchema] })
  schedule: Schedule[];
}
export const FilmSchema = SchemaFactory.createForClass(Film);
