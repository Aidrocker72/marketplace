import { useFavoritesStore } from '@process/favorites/lib/favorites-service';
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
  const favoriteIds = useFavoritesStore(state => state.favoriteIds);
  const toggleFavoriteInStore = useFavoritesStore(
    state => state.toggleFavorite
  );
  const addFavoriteInStore = useFavoritesStore(state => state.addFavorite);
  const removeFavoriteInStore = useFavoritesStore(
    state => state.removeFavorite
  );
  const isFavoriteInStore = useFavoritesStore(state => state.isFavorite);
  const getFavoriteIds = useFavoritesStore(state => state.getFavorites);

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

  const favorites: IProduct[] = [];

  return {
    favoriteIds,
    favorites,
    isFavorite,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    getFavorites: getFavoriteIds,
  };
};
