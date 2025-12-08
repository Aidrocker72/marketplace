// Главный файл для инициализации сервисов

import { productApi, categoryApi } from '@shared/api';
import ProductService from '@entity/product/lib/product-service';
import CategoryService from '@entity/category/lib/category-service';
import CartService from '@process/cart/lib/cart-service';
import FavoritesService from '@process/favorites/lib/favorites-service';

// Инициализация сервисов
const productService = new ProductService(productApi);
const categoryService = new CategoryService(categoryApi);
const cartService = new CartService();
const favoritesService = new FavoritesService();

// Экспортируем сервисы
export {
  productService,
  categoryService,
  cartService,
  favoritesService
};

// Экспортируем классы для DI при необходимости
export {
  ProductService,
  CategoryService,
  CartService,
  FavoritesService
};