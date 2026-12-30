import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Film } from '../entities/film.entity';
import { Schedule } from '../entities/schedule.entity';

@Injectable()
export class FilmsRepository {
  constructor(
    @InjectRepository(Film)
    private readonly filmRepository: Repository<Film>,
    @InjectRepository(Schedule)
    private readonly scheduleRepository: Repository<Schedule>,
  ) {}
  findAll() {
    return this.filmRepository.find({
      relations: {
        schedule: true,
      },
    });
  }
  findById(id: string) {
    return this.filmRepository.findOne({
      where: { id },
      relations: {
        schedule: true,
      },
    });
  }
  async reserveSeat(filmId: string, sessionId: string, seat: string) {
    const result = await this.scheduleRepository
      .createQueryBuilder()
      .update(Schedule)
      .set({
        taken: () =>
          `CASE WHEN "taken" = '' THEN :seat ELSE "taken" || ',' || :seat END`,
      })
      .where('"filmId" = :filmId', { filmId })
      .andWhere('"id" = :sessionId', { sessionId })
      .andWhere(`NOT (:seat = ANY(string_to_array("taken", ',')))`)
      .setParameter('seat', seat)
      .execute();
    if (!result.affected) {
      return null;
    }
    return this.findById(filmId);
  }
  async releaseSeat(filmId: string, sessionId: string, seat: string) {
    return this.scheduleRepository
      .createQueryBuilder()
      .update(Schedule)
      .set({
        taken: () =>
          `array_to_string(array_remove(string_to_array("taken", ','), :seat), ',')`,
      })
      .where('"filmId" = :filmId', { filmId })
      .andWhere('"id" = :sessionId', { sessionId })
      .andWhere(`:seat = ANY(string_to_array("taken", ','))`)
      .setParameter('seat', seat)
      .execute();
  }
}
