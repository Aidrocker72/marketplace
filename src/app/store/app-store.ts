import { create } from 'zustand';
import { IProduct, ICategory } from '@types';

interface AppStore {
  // Состояния загрузки
  isLoading: boolean;
  error: string | null;
  
  // Данные приложения
  categories: ICategory[];
  recentlyViewedProducts: IProduct[];
  
 // Методы для управления состоянием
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
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  setCategories: (categories) => set({ categories }),
  
  addRecentlyViewedProduct: (product) => {
    const { recentlyViewedProducts } = get();
    // Удаляем дубликат, если продукт уже есть
    const filteredProducts = recentlyViewedProducts.filter(p => p.id !== product.id);
    // Добавляем продукт в начало массива и ограничиваем длину 10 элементами
    const updatedProducts = [product, ...filteredProducts].slice(0, 10);
    set({ recentlyViewedProducts: updatedProducts });
  },
  
  clearError: () => set({ error: null })
}));