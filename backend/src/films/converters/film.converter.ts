import { FilmDto } from '../dto/films.dto';
import { Film } from '../schemas/film.schema';
import { ScheduleConverter } from './schedule.converter';

export class FilmConverter {
  static toEntity(dto: FilmDto): Film {
    return {
      ...dto,
      schedule: dto.schedule.map((item) => ScheduleConverter.toEntity(item)),
    };
  }
  static toDto(film: Film): FilmDto {
    return {
      ...film,
      schedule: film.schedule.map((item) => ScheduleConverter.toDto(item)),
    };
  }
}
