import { Routes, Route, Navigate } from 'react-router-dom';
import { MainPage } from '@pages/main/ui';
import { ProductPage } from '@pages/product/ui';
import { CartPage } from '@pages/cart/ui';
import { FavoritesPage } from '@pages/favorites/ui';
import { CategoryPage } from '@pages/category/ui';
import { SearchResultsPage } from '@pages/search-results/ui';
import { ProductsPage } from '@pages/products/ui';
import { CategoriesPage } from '@pages/categories/ui';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/category/:id" element={<CategoryPage />} />
      <Route path="/search" element={<SearchResultsPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
