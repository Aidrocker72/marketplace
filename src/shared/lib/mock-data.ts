// Mock данные для Marketplace

import { IProduct, ICategory } from '@types';

export const MOCK_CATEGORIES: ICategory[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Electronic devices and accessories',
    productCount: 50,
  },
  {
    id: 'jewelery',
    name: 'Jewelery',
    description: 'Jewelry items',
    productCount: 20,
  },
  {
    id: 'men-clothing',
    name: "Men's Clothing",
    description: 'Clothing for men',
    productCount: 30,
  },
  {
    id: 'women-clothing',
    name: "Women's Clothing",
    description: 'Clothing for women',
    productCount: 35,
  },
];

export const MOCK_PRODUCTS: IProduct[] = [
  {
    id: '1',
    title: 'Fancy Product',
    description: 'This is a fancy product with great features',
    price: 129.99,
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    rating: {
      rate: 4.5,
      count: 120,
    },
    discountPercentage: 10,
    stock: 50,
    brand: 'Brand A',
  },
  {
    id: '2',
    title: 'Premium Headphones',
    description: 'High-quality headphones with noise cancellation',
    price: 199.99,
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg',
    rating: {
      rate: 4.8,
      count: 85,
    },
    discountPercentage: 15,
    stock: 30,
    brand: 'Brand B',
  },
  {
    id: '3',
    title: 'Gold Watch',
    description: 'Luxury gold watch with premium materials',
    price: 249.99,
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg',
    rating: {
      rate: 4.3,
      count: 65,
    },
    discountPercentage: 5,
    stock: 10,
    brand: 'Brand C',
  },
  {
    id: '4',
    title: 'Silver Ring',
    description: 'Beautiful silver ring for daily wear',
    price: 89.99,
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/61sbLlJwJFL._AC_UL640_QL65_.jpg',
    rating: {
      rate: 4.0,
      count: 90,
    },
    discountPercentage: 20,
    stock: 40,
    brand: 'Brand D',
  },
  {
    id: '5',
    title: 'Casual T-Shirt',
    description: 'Comfortable cotton t-shirt for everyday wear',
    price: 29.99,
    category: 'men-clothing',
    image:
      'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg',
    rating: {
      rate: 3.9,
      count: 110,
    },
    discountPercentage: 25,
    stock: 100,
    brand: 'Brand E',
  },
  {
    id: '6',
    title: 'Designer Jeans',
    description: 'Premium designer jeans for men',
    price: 79.99,
    category: 'men-clothing',
    image: 'https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_.jpg',
    rating: {
      rate: 4.2,
      count: 75,
    },
    discountPercentage: 30,
    stock: 60,
    brand: 'Brand F',
  },
  {
    id: '7',
    title: 'Summer Dress',
    description: 'Lightweight summer dress for women',
    price: 59.99,
    category: 'women-clothing',
    image: 'https://fakestoreapi.com/img/61pHAEJ4pPL._AC_UX679_.jpg',
    rating: {
      rate: 4.6,
      count: 95,
    },
    discountPercentage: 15,
    stock: 80,
    brand: 'Brand G',
  },
  {
    id: '8',
    title: 'Winter Coat',
    description: 'Warm winter coat for cold weather',
    price: 149.99,
    category: 'women-clothing',
    image: 'https://fakestoreapi.com/img/71znyD76FYL._AC_UY879_.jpg',
    rating: {
      rate: 4.7,
      count: 70,
    },
    discountPercentage: 12,
    stock: 25,
    brand: 'Brand H',
  },
];

// Генерация дополнительных продуктов для демонстрации пагинации
export const generateMockProducts = (
  count: number = 100,
  startIndex: number = 0
): IProduct[] => {
  const categories = [
    'electronics',
    'jewelery',
    'men-clothing',
    'women-clothing',
  ];
  const brands = [
    'Brand A',
    'Brand B',
    'Brand C',
    'Brand D',
    'Brand E',
    'Brand F',
    'Brand G',
    'Brand H',
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: `${startIndex + i + 1}`,
    title: `Product ${startIndex + i + 1}`,
    description: `This is product number ${
      startIndex + i + 1
    } with great features`,
    price: Math.floor(Math.random() * 500) + 10,
    category: categories[Math.floor(Math.random() * categories.length)],
    image: 'https://via.placeholder.com/300',
    rating: {
      rate: parseFloat((Math.random() * 3 + 2).toFixed(1)), // Рейтинг от 2 до 5
      count: Math.floor(Math.random() * 200),
    },
    discountPercentage: Math.floor(Math.random() * 30),
    stock: Math.floor(Math.random() * 100),
    brand: brands[Math.floor(Math.random() * brands.length)],
  }));
};

export const ALL_MOCK_PRODUCTS = [
  ...MOCK_PRODUCTS,
  ...generateMockProducts(92, MOCK_PRODUCTS.length),
];
