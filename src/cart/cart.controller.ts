import { Body, Controller, Param, Delete, Get, Post, Put, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.auth.guard';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
    constructor(private cartService: CartService) { }

    @Post('add')
    addToCart(@Req() req, @Body() dto: AddToCartDto) {
        const userId = req.user?.userId;
        return this.cartService.addToCart(userId, dto);
    }

    @Get()
    getCart(@Req() req) {
        const userId = req.user?.userId;
        return this.cartService.getCart(userId);
    }

    @Put('update')
    updateCart(@Req() req, @Body() dto: UpdateCartDto) {
        const userId = req.user?.userId;
        return this.cartService.updateCartItem(userId, dto);
    }

    @Delete('remove/:productId')
    removeFromCart(@Req() req, @Param('productId') productId: string) {
        const userId = req.user?.userId;
        return this.cartService.removeFromCart(userId, productId);
    }

    @Delete('clear')
    clearCart(@Req() req) {
        const userId = req.user?.userId;
        return this.cartService.clearCart(userId);
    }
}