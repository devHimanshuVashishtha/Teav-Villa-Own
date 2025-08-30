import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { privateDecrypt } from 'crypto';
import { Cart, CartDocument } from './schema/cart.schema';
import { Model } from 'mongoose';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';

@Injectable()
export class CartService {
    constructor(@InjectModel(Cart.name) private cartModel: Model<CartDocument>) { }
    async addToCart(userId: string, addToCartDto: AddToCartDto) {
        let cart = await this.cartModel.findOne({ userId })

        if (!cart) {
            cart = new this.cartModel({
                userId,
                products: [{ productId: addToCartDto.productId, quantity: addToCartDto.quantity }]
            })
        }
        else {
            const index = cart.products.findIndex(
                (p) => p.productId.toString() === addToCartDto.productId,
            );
            if (index > -1) {
                cart.products[index].quantity += addToCartDto.quantity
            } else {
                cart.products.push({ productId: addToCartDto.productId, quantity: addToCartDto.quantity })
            }
        }
        return cart.save()
    }


    async getCart(userId: string) {
        return this.cartModel.findOne({ userId }).populate('product.productId')
    }

    async updateCartItem(userId: string, updateCartDto: UpdateCartDto) {
        const cart = await this.cartModel.findOne({ userId })
        if (!cart) throw new NotFoundException('cart Not Found')

        const index = cart.products.findIndex(
            (p) => p.productId.toString() === updateCartDto.productId,
        );
        if (index === -1) throw new NotFoundException('Product Not Found')
        cart.products[index].quantity = updateCartDto.quantity
        return cart.save();
    }

    async removeFromCart(userId: string, productId: string) {
        const cart = await this.cartModel.findOne({ userId })
        if (!cart) throw new NotFoundException('Cart not Found')
        cart.products = cart.products.filter(
            (p) => p.productId.toString() !== productId,
        )
        return cart.save();
    }

    async clearCart(userId: string) {
        return this.cartModel.findOneAndUpdate({ userId }, { products: [] })
    }
}
