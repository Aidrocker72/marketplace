import { IFavoriteService } from '@shared/lib/types';
import { IProduct } from '@types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  favoriteIds: string[];
  toggleFavorite: (productId: string) => void;
  addFavorite: (productId: string) => void;
  removeFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  getFavorites: () => string[];
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteIds: [],
      
      toggleFavorite: (productId) => {
        const { favoriteIds } = get();
        const isFavorite = favoriteIds.includes(productId);
        
        if (isFavorite) {
          set({
            favoriteIds: favoriteIds.filter(id => id !== productId)
          });
        } else {
          set({
            favoriteIds: [...favoriteIds, productId]
          });
        }
      },
      
      addFavorite: (productId) => {
        const { favoriteIds } = get();
        if (!favoriteIds.includes(productId)) {
          set({
            favoriteIds: [...favoriteIds, productId]
          });
        }
      },
      
      removeFavorite: (productId) => {
        const { favoriteIds } = get();
        set({
          favoriteIds: favoriteIds.filter(id => id !== productId)
        });
      },
      
      isFavorite: (productId) => {
        return get().favoriteIds.includes(productId);
      },
      
      getFavorites: () => {
        return get().favoriteIds;
      }
    }),
    {
      name: 'favorites-storage',
      partialize: (state) => ({ favoriteIds: state.favoriteIds })
    }
  )
);

class FavoritesService implements IFavoriteService {
  getFavorites(): IProduct[] {
    // В реальном приложении здесь будет логика получения продуктов по ID избранных
    // Пока возвращаем пустой массив, так как нет возможности получить продукты
    console.warn('getFavorites: В реальном приложении здесь должна быть логика получения продуктов по ID избранных');
    return [];
  }

 toggleFavorite(product: IProduct): void {
    useFavoritesStore.getState().toggleFavorite(product.id);
  }

  isFavorite(productId: string): boolean {
    return useFavoritesStore.getState().isFavorite(productId);
 }

  removeFavorite(productId: string): void {
    useFavoritesStore.getState().removeFavorite(productId);
  }
}

export default FavoritesService;