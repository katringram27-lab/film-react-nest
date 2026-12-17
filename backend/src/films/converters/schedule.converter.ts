import { ScheduleDto } from '../dto/schedule.dto';
import { Schedule } from '../schemas/schedule.schema';

export class ScheduleConverter {
  static toEntity(dto: ScheduleDto): Schedule {
    return {
      ...dto,
      daytime: new Date(dto.daytime),
    };
  }
  static toDto(schedule: Schedule): ScheduleDto {
    return {
      id: schedule.id,
      daytime: new Date(schedule.daytime).toISOString(),
      hall: schedule.hall,
      rows: schedule.rows,
      seats: schedule.seats,
      price: schedule.price,
      taken: schedule.taken,
    };
    //return {
    //...schedule,
    //daytime: new Date(schedule.daytime).toISOString(),
    //daytime: schedule.daytime.toISOString(),
    //};
  }
}
