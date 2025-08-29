import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Order, OrderDocument } from './schema/order.schema';
import { Model } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order-status.dto';


@Injectable()
export class OrderService {
      constructor(@InjectModel(Order.name) private orderModel: Model<OrderDocument>) {}

  async create(createOrderDto: CreateOrderDto, userId: string) {
    const newOrder = new this.orderModel({
      ...createOrderDto,
      user: userId,
    });
    return newOrder.save();
  }

  async findAll() {
    return this.orderModel.find().populate("user").populate("items.product").exec();
  }

  async findOne(id: string) {
    return this.orderModel.findById(id).populate("user").populate("items.product").exec();
  }

  async update(id: string, updateOrderDto: UpdateOrderDto) {
    return this.orderModel.findByIdAndUpdate(id, updateOrderDto, { new: true }).exec();
  }

  async remove(id: string) {
    return this.orderModel.findByIdAndDelete(id).exec();
  }
}
