import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { AppConfig } from '../app.config.provider';
import { FilmsRepository } from './repositories/films.repository';
import { FilmConverter } from './converters/film.converter';
import { ScheduleConverter } from './converters/schedule.converter';

@Injectable()
export class FilmsService {
  constructor(
    @Inject('CONFIG') private readonly config: AppConfig,
    private readonly filmsRepository: FilmsRepository,
  ) {}

  async getFilms() {
    const films = await this.filmsRepository.findAll();
    return {
      total: films.length,
      items: films.map((film) => FilmConverter.toDto(film)),
    };
  }
  async getSchedule(id: string) {
    const film = await this.filmsRepository.findById(id);
    if (!film) {
      throw new NotFoundException('Фильм не найден');
    }
    return {
      total: film.schedule.length,
      items: film.schedule.map((item) => ScheduleConverter.toDto(item)),
    };
  }
}
