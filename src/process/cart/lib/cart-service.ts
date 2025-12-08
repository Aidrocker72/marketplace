import { ICartService, ICartItem } from '@shared/lib/types';
import { IProduct } from '@types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  items: ICartItem[];
  addItem: (product: IProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item.product.id === product.id);
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          });
        } else {
          set({
            items: [...items, { product, quantity }]
          });
        }
      },
      
      removeItem: (productId) => {
        set({
          items: get().items.filter(item => item.product.id !== productId)
        });
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        
        set({
          items: get().items.map(item =>
            item.product.id === productId
              ? { ...item, quantity }
              : item
          )
        });
      },
      
      clearCart: () => {
        set({ items: [] });
      },
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items })
    }
 )
);

class CartService implements ICartService {
  getCartItems(): ICartItem[] {
    return useCartStore.getState().items;
  }

  addToCart(product: IProduct, quantity?: number): void {
    useCartStore.getState().addItem(product, quantity);
  }

  removeFromCart(productId: string): void {
    useCartStore.getState().removeItem(productId);
  }

 updateQuantity(productId: string, quantity: number): void {
    useCartStore.getState().updateQuantity(productId, quantity);
  }

  clearCart(): void {
    useCartStore.getState().clearCart();
  }

 getTotalItems(): number {
    return useCartStore.getState().getTotalItems();
  }

  getTotalPrice(): number {
    return useCartStore.getState().getTotalPrice();
  }
}

export default CartService;