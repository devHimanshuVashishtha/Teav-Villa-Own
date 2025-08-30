import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Order, OrderDocument } from './schema/order.schema';
import { Model } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order-status.dto';
import { CartService } from 'src/cart/cart.service';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    private readonly cartService: CartService,
  ) { }

  async create(createOrderDto: CreateOrderDto, userId: string) {

    const cart = await this.cartService.getCart(userId);
    if (!cart || cart.products.length === 0) throw new NotFoundException('Cart is empty');

    const newOrder = new this.orderModel({
      items: cart.products.map(p => ({ product: p.productId, quantity: p.quantity })),
      address: createOrderDto.address,
      paymentMethod: createOrderDto.paymentMethod,
      user: userId,
    });


    await this.cartService.clearCart(userId);

    return newOrder.save();
  }

  async findAll() {
    return this.orderModel.find().populate('user').populate('items.product').exec();
  }

  async findOne(id: string) {
    return this.orderModel.findById(id).populate('user').populate('items.product').exec();
  }

  async update(id: string, updateOrderDto: UpdateOrderDto) {
    return this.orderModel.findByIdAndUpdate(id, updateOrderDto, { new: true }).exec();
  }

  async remove(id: string) {
    return this.orderModel.findByIdAndDelete(id).exec();
  }
}
