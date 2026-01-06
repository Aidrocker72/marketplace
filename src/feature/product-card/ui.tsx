import React from 'react';
import { Card, CardContent, CardMedia, CardHeader, Button } from '@shared/ui';
import { IProduct } from '@types';
import { NavLink } from 'react-router-dom';
import { useCart } from '@shared/hooks';
import { useFavorites } from '@shared/hooks';
import { useCartStore } from '@process/cart/lib/cart-service';
import './product-card.css';

interface ProductCardProps {
  product: IProduct;
}

// Компонент обертка для обеспечения перерисовки при изменении корзины
const ProductCardWrapper: React.FC<{ product: IProduct }> = ({ product }) => {
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  // Подписываемся на конкретный элемент корзины
  const cartItem = useCartStore(state =>
    state.items.find(item => item.product.id === product.id)
  );

  const isInCartResult = !!cartItem;
  const itemQuantity = cartItem ? cartItem.quantity : 0;
  const isProductFavorite = isFavorite(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  return (
    <NavLink to={`/product/${product.id}`} className="product-card__link">
      <Card className="product-card">
        <CardMedia
          src={product.image}
          alt={product.title}
          className="product-card__image"
        />
        <CardHeader title={product.title} className="product-card__header" />
        <CardContent className="product-card__content">
          <div className="product-card__price">${product.price}</div>
          <div className="product-card__rating">
            Рейтинг: {product.rating?.rate} ({product.rating?.count} отзывов)
          </div>
        </CardContent>
        <div className="product-card__actions">
          <Button
            variant={isInCartResult ? 'success' : 'primary'}
            size="small"
            onClick={handleAddToCart}
          >
            {isInCartResult ? `В корзине (${itemQuantity})` : 'В корзину'}
          </Button>
          <Button
            variant={isProductFavorite ? 'danger' : 'secondary'}
            size="small"
            onClick={handleToggleFavorite}
          >
            {isProductFavorite ? 'Убрать из избранного' : 'В избранное'}
          </Button>
        </div>
      </Card>
    </NavLink>
  );
};

interface ProductCardProps {
  product: IProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return <ProductCardWrapper product={product} />;
};

ProductCard.displayName = 'ProductCard';

ProductCard.displayName = 'ProductCard';
