import { Controller, Get, Post, Body, Param, Delete, Put, UseGuards, Req } from "@nestjs/common";
import { OrderService } from "./order.service";
import { CreateOrderDto } from "./dto/create-order.dto";
import { UpdateOrderDto } from "./dto/update-order-status.dto";
import { JwtAuthGuard } from "src/auth/jwt.auth.guard";

@Controller("orders")
export class OrderController {
    constructor(private readonly orderService: OrderService) { }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() createOrderDto: CreateOrderDto, @Req() req) {
        const userId = req.user.userId;
        return this.orderService.create(createOrderDto, userId);
    }

    @UseGuards(JwtAuthGuard)
    @Get()
    findAll() {
        return this.orderService.findAll();
    }


    @UseGuards(JwtAuthGuard)
    @Get(":id")
    findOne(@Param("id") id: string) {
        return this.orderService.findOne(id);
    }

    @UseGuards(JwtAuthGuard)
    @Put(":id")
    update(@Param("id") id: string, @Body() updateOrderDto: UpdateOrderDto) {
        return this.orderService.update(id, updateOrderDto);
    }


    @UseGuards(JwtAuthGuard)
    @Delete(":id")
    remove(@Param("id") id: string) {
        return this.orderService.remove(id);
    }
}
