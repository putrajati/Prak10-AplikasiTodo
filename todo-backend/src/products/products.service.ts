import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';

import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    if (createProductDto.price < 0) {
      throw new BadRequestException('Price cannot be negative');
    }

    const product = this.productRepository.create(createProductDto);

    return this.productRepository.save(product);
  }

  async findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    await this.findOne(id); // Akan melempar exception jika data tidak ditemukan

    await this.productRepository.update(id, updateProductDto);

    return this.findOne(id);
  }

  async delete(id: number): Promise<{ message: string }> {
    const result = await this.productRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return {
      message: `Product with ID ${id} successfully deleted`,
    };
  }

  async search(keyword: string): Promise<Product[]> {
    if (!keyword || keyword.trim() === '') {
      return this.findAll();
    }

    return this.productRepository.find({
      where: [
        {
          name: Like(`%${keyword}%`),
        },
        {
          description: Like(`%${keyword}%`),
        },
      ],
    });
  }

  async findByCategory(category: string): Promise<Product[]> {
    return this.productRepository.find({
      where: {
        category,
      },
    });
  }
}