import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module';
import { MongooseModule } from '@nestjs/mongoose';
import { BlogModule } from './blog/blog.module';
import { CollectionsModule } from './collections/collections.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { OrderModule } from './order/order.module';
import { CartController } from './cart/cart.controller';
import { CartService } from './cart/cart.service';
import { CartModule } from './cart/cart.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot('mongodb://localhost:27017/nest-products'),
    ProductsModule,
    BlogModule,
    CollectionsModule,
    UsersModule,
    AuthModule,
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_ID || "himanshuvashishtha.hp@gmail.com",
          pass: process.env.PASS || "cxnz njhs iune jvma"
        },
      },
      defaults: {
        form: '"noreply"<support@gmail.com>'
      }
    }),
    OrderModule,
    CartModule
  ],
  // controllers: [CartController],
  // providers: [CartService],



})
export class AppModule { }
