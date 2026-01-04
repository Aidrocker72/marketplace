import { IProduct, IFilterOptions } from '@types';
import { IProductService } from '@shared/lib/types';
import ProductApi from '@shared/api/product-api';

class ProductService implements IProductService {
  private productApi: ProductApi;

  constructor(productApi: ProductApi) {
    this.productApi = productApi;
  }

  async getAllProducts(
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }> {
    const response = await this.productApi.getAllProducts(options);
    return {
      products: response.products,
      total: response.total,
    };
  }

  async getProductById(id: string): Promise<IProduct> {
    return await this.productApi.getProductById(id);
  }

  async getProductsByCategory(
    categoryId: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }> {
    const response = await this.productApi.getProductsByCategory(
      categoryId,
      options
    );
    return {
      products: response.products,
      total: response.total,
    };
  }

  async searchProducts(
    query: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }> {
    const response = await this.productApi.searchProducts(query, options);
    return {
      products: response.products,
      total: response.total,
    };
  }
}

export default ProductService;
