import { create } from 'zustand';
import { IProduct, ICategory } from '@types';

interface AppStore {
  isLoading: boolean;
  error: string | null;

  categories: ICategory[];
  recentlyViewedProducts: IProduct[];

  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCategories: (categories: ICategory[]) => void;
  addRecentlyViewedProduct: (product: IProduct) => void;
  clearError: () => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  isLoading: false,
  error: null,
  categories: [],
  recentlyViewedProducts: [],

  setLoading: loading => set({ isLoading: loading }),

  setError: error => set({ error }),

  setCategories: categories => set({ categories }),

  addRecentlyViewedProduct: product => {
    const { recentlyViewedProducts } = get();
    const filteredProducts = recentlyViewedProducts.filter(
      p => p.id !== product.id
    );
    const updatedProducts = [product, ...filteredProducts].slice(0, 10);
    set({ recentlyViewedProducts: updatedProducts });
  },

  clearError: () => set({ error: null }),
}));
