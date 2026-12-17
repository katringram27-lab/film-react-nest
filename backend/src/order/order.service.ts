import { Injectable, ConflictException } from '@nestjs/common';
import { OrderDto } from './dto/order.dto';
import { randomUUID } from 'crypto';
import { FilmsRepository } from '../films/repositories/films.repository';

@Injectable()
export class OrderService {
  constructor(private readonly filmsRepository: FilmsRepository) {}
  async createOrder(order: OrderDto) {
    const items = [];
    const reservedSeats = [];
    try {
      for (const ticket of order.tickets) {
        const seat = `${ticket.row}:${ticket.seat}`;
        const film = await this.filmsRepository.reserveSeat(
          ticket.film,
          ticket.session,
          seat,
        );
        if (!film) {
          throw new ConflictException(
            'Место уже занято или фильм/сеанс не найден',
          );
        }
        reservedSeats.push({
          filmId: ticket.film,
          sessionId: ticket.session,
          seat,
        });
        items.push({
          ...ticket,
          id: randomUUID(),
        });
      }
    } catch (error) {
      for (const reserved of reservedSeats) {
        await this.filmsRepository.releaseSeat(
          reserved.filmId,
          reserved.sessionId,
          reserved.seat,
        );
      }

      throw error;
    }
    return {
      total: items.length,
      items,
    };
  }
}
