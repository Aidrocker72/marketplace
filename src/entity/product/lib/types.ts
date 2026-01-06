import { IFilterOptions, IProduct } from '@/types';

export interface IProductService {
  getAllProducts(
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;
  getProductById(id: string): Promise<IProduct>;
  getProductsByCategory(
    categoryId: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;
  searchProducts(
    query: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;
}
