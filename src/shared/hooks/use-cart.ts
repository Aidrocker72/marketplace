import { useCartStore } from '@process/cart/lib/cart-service';
import { IProduct, ICartItem } from '@types';

interface UseCartReturn {
  items: ICartItem[];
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
  const items = useCartStore(state => state.items);
  const addItem = useCartStore(state => state.addItem);
  const removeItem = useCartStore(state => state.removeItem);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const clearCart = useCartStore(state => state.clearCart);
  const getTotalItems = useCartStore(state => state.getTotalItems);
  const getTotalPrice = useCartStore(state => state.getTotalPrice);

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const isInCart = (productId: string) => {
    return items.some(item => item.product.id === productId);
  };

  const getItemQuantity = (productId: string) => {
    const item = items.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  };

  // Экспортируем также специальные функции для получения состояния конкретного продукта
  const isProductInCart = (productId: string) =>
    items.some(item => item.product.id === productId);
  const getProductQuantityInCart = (productId: string) => {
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
    getItemQuantity,
  };
};

// Дополнительный хук для получения информации о конкретном продукте в корзине
export const useProductInCart = (productId: string) => {
  const cartItem = useCartStore(state =>
    state.items.find(item => item.product.id === productId)
  );

  return {
    isInCart: !!cartItem,
    quantity: cartItem ? cartItem.quantity : 0,
  };
};
