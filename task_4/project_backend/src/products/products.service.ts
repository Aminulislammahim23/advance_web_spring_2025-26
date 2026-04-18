import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Products } from './entities/products.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private repo: Repository<Products>,
  ) {}

  async create(dto) {
    const product = this.repo.create(dto);
    await this.repo.save(product);
    return { message: 'Product created', data: product };
  }

  async findAll() {
    const data = await this.repo.find({
      order: { createdAt: 'DESC' },
    });
    return { message: 'All products', count: data.length, data };
  }

  async findOne(id: number) {
    const product = await this.repo.findOne({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return { message: 'Single product', data: product };
  }

  async update(id: number, dto) {
    await this.findOne(id);
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async replace(id: number, dto) {
    await this.findOne(id);
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.repo.delete(id);
    return { message: 'Deleted', id };
  }

  async findByCategory(category: string) {
    const data = await this.repo.find({ where: { category } });
    return { message: 'Category products', count: data.length, data };
  }

  async search(keyword: string) {
    const data = await this.repo.find({
      where: { name: ILike(`%${keyword}%`) },
    });
    return { message: 'Search result', count: data.length, data };
  }

  async toggleActive(id: number) {
    const product = await this.findOne(id);
    product.data.isActive = !product.data.isActive;
    await this.repo.save(product.data);
    return { message: 'Toggled', data: product.data };
  }
}