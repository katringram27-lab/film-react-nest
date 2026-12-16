import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { OrderDto } from './dto/order.dto';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}
  @HttpCode(200)
  @Post()
  createOrder(@Body() body: OrderDto) {
    return this.orderService.createOrder(body);
  }
}
