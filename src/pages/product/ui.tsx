import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Card, CardContent, CardMedia, Button, Loader } from '@shared/ui';
import { useProducts } from '@shared/hooks';
import { useCart } from '@shared/hooks';
import { useFavorites } from '@shared/hooks';
import './product.css';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
 const { products, loading, error, refetch } = useProducts();
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  
  const product = products.find(p => p.id === id);

  useEffect(() => {
    if (!product && id) {
      refetch();
    }
  }, [id, product, refetch]);

  if (loading && !product) {
    return (
      <Container>
        <div className="product-page__loading">
          <Loader />
        </div>
      </Container>
    );
  }

  if (error && !product) {
    return (
      <Container>
        <div className="product-page__error">
          Ошибка: {error}
        </div>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container>
        <div className="product-page__not-found">
          Товар не найден
        </div>
      </Container>
    );
  }

  const handleAddToCart = () => {
    addItem(product, 1);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product);
 };

  return (
    <Container>
      <div className="product-page">
        <div className="product-page__gallery">
          <Card className="product-page__image-card">
            <CardMedia
              src={product.image}
              alt={product.title}
              className="product-page__main-image"
            />
          </Card>
          {/* Дополнительные изображения можно добавить сюда */}
        </div>
        
        <div className="product-page__info">
          <h1 className="product-page__title">{product.title}</h1>
          
          <div className="product-page__rating">
            Рейтинг: {product.rating?.rate} ({product.rating?.count} отзывов)
          </div>
          
          <div className="product-page__price">${product.price}</div>
          
          <div className="product-page__description">
            {product.description}
          </div>
          
          <div className="product-page__actions">
            <Button 
              variant="primary" 
              size="large"
              onClick={handleAddToCart}
              className="product-page__add-to-cart"
            >
              Добавить в корзину
            </Button>
            
            <Button 
              variant={isFavorite(product.id) ? "danger" : "secondary"} 
              size="large"
              onClick={handleToggleFavorite}
              className="product-page__favorite"
            >
              {isFavorite(product.id) ? "Убрать избранного" : "В избранное"}
            </Button>
          </div>
          
          <div className="product-page__details">
            <div className="product-page__detail-item">
              <strong>Категория:</strong> {product.category}
            </div>
            <div className="product-page__detail-item">
              <strong>В наличии:</strong> {product.stock || 'N/A'}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};