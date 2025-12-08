import { useFavoritesStore } from '@app/store';
import { IProduct } from '@types';

interface UseFavoritesReturn {
  favoriteIds: string[];
  favorites: IProduct[]; // В реальном приложении здесь будут продукты
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (product: IProduct) => void;
  addFavorite: (product: IProduct) => void;
  removeFavorite: (productId: string) => void;
  getFavorites: () => string[];
}

export const useFavorites = (): UseFavoritesReturn => {
  const {
    favoriteIds,
    toggleFavorite: toggleFavoriteInStore,
    addFavorite: addFavoriteInStore,
    removeFavorite: removeFavoriteInStore,
    isFavorite: isFavoriteInStore,
    getFavorites: getFavoriteIds
  } = useFavoritesStore();

  const isFavorite = (productId: string) => {
    return isFavoriteInStore(productId);
  };

  const toggleFavorite = (product: IProduct) => {
    toggleFavoriteInStore(product.id);
 };

  const addFavorite = (product: IProduct) => {
    addFavoriteInStore(product.id);
  };

  const removeFavorite = (productId: string) => {
    removeFavoriteInStore(productId);
 };

  // В реальном приложении здесь будет логика получения продуктов по ID
  // Пока возвращаем пустой массив
  const favorites: IProduct[] = [];

  return {
    favoriteIds,
    favorites,
    isFavorite,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    getFavorites: getFavoriteIds
 };
};