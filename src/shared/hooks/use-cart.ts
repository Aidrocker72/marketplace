import { useEffect } from 'react';
import { useCartStore } from '@app/store';
import { IProduct } from '@types';

interface UseCartReturn {
  items: any[]; // ICartItem[], но пока используем any из-за импорта
  totalItems: number;
  totalPrice: number;
  addItem: (product: IProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  getItemQuantity: (productId: string) => number;
}

export const useCart = (): UseCartReturn => {
  const {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice
  } = useCartStore();

  // Подписываемся на изменение количества элементов и общей цены
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const isInCart = (productId: string) => {
    return items.some(item => item.product.id === productId);
  };

  const getItemQuantity = (productId: string) => {
    const item = items.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  };

  return {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity
  };
};