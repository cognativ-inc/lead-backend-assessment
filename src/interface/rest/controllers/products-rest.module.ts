
import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';

@Module({
  controllers: [ProductsController],
  providers: [
    // TODO: register use cases + repositories
  ],
})
export class ProductsRestModule {}
