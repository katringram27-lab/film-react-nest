import { ScheduleDto } from '../dto/schedule.dto';
import { Schedule } from '../entities/schedule.entity';

export class ScheduleConverter {
  static toEntity(dto: ScheduleDto): Schedule {
    return {
      ...dto,
      taken: dto.taken.join(','),
    } as Schedule;
  }
  static toDto(schedule: Schedule): ScheduleDto {
    return {
      id: schedule.id,
      daytime: schedule.daytime,
      hall: schedule.hall,
      rows: schedule.rows,
      seats: schedule.seats,
      price: schedule.price,
      taken: schedule.taken ? schedule.taken.split(',') : [],
    };
    //return {
    //...schedule,
    //daytime: new Date(schedule.daytime).toISOString(),
    //daytime: schedule.daytime.toISOString(),
    //};
  }
}
