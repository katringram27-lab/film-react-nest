import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Film } from '../schemas/film.schema';

@Injectable()
export class FilmsRepository {
  constructor(
    @InjectModel(Film.name)
    private readonly filmModel: Model<Film>,
  ) {}
  findAll() {
    return this.filmModel.find().lean().exec();
    //return this.filmModel.find().exec();
  }
  findById(id: string) {
    return this.filmModel.findOne({ id }).exec();
  }
  async reserveSeat(filmId: string, sessionId: string, seat: string) {
    return this.filmModel
      .findOneAndUpdate(
        {
          id: filmId,
          schedule: {
            $elemMatch: {
              id: sessionId,
              taken: { $ne: seat },
            },
          },
        },
        {
          $addToSet: {
            'schedule.$.taken': seat,
          },
        },
        { new: true },
      )
      .exec();
  }
  async releaseSeat(filmId: string, sessionId: string, seat: string) {
    return this.filmModel
      .updateOne(
        {
          id: filmId,
          schedule: {
            $elemMatch: {
              id: sessionId,
            },
          },
        },
        {
          $pull: {
            'schedule.$.taken': seat,
          },
        },
      )
      .exec();
  }
}
