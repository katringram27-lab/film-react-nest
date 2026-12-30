import { FilmDto } from '../dto/films.dto';
import { Film } from '../entities/film.entity';
import { ScheduleConverter } from './schedule.converter';

export class FilmConverter {
  static toEntity(dto: FilmDto): Film {
    return {
      ...dto,
      tags: dto.tags.join(','),
      schedule: dto.schedule.map((item) => ScheduleConverter.toEntity(item)),
    } as Film;
  }
  static toDto(film: Film): FilmDto {
    return {
      ...film,
      tags: film.tags ? film.tags.split(',') : [],
      schedule: film.schedule.map((item) => ScheduleConverter.toDto(item)),
    };
  }
}
