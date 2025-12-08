import React from 'react';
import { Container, Card, CardContent, CardMedia, Button } from '@shared/ui';
import { useProducts } from '@shared/hooks';
import { useParams } from 'react-router-dom';
import './category.css';

export const CategoryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, loading, error, filters, updateFilters } = useProducts({
    initialFilters: { category: id }
  });

  if (loading) {
    return (
      <Container>
        <div className="category-page__loading">
          Загрузка товаров...
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="category-page__error">
          Ошибка: {error}
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="category-page">
        <h1 className="category-page__title">Категория: {id}</h1>
        
        <div className="category-page__filters">
          <div className="category-page__price-filter">
            <label>Цена:</label>
            <div className="category-page__price-range">
              <input 
                type="number" 
                placeholder="Мин. цена" 
                onChange={(e) => updateFilters({ minPrice: Number(e.target.value) || undefined })}
              />
              <input 
                type="number" 
                placeholder="Макс. цена" 
                onChange={(e) => updateFilters({ maxPrice: Number(e.target.value) || undefined })}
              />
            </div>
          </div>
          
          <div className="category-page__rating-filter">
            <label>Мин. рейтинг:</label>
            <select
              onChange={(e) => updateFilters({ minRating: Number(e.target.value) || undefined })}
            >
              <option value="">Любой</option>
              <option value="1">1 звезда</option>
              <option value="2">2 звезды</option>
              <option value="3">3 звезды</option>
              <option value="4">4 звезды</option>
              <option value="5">5 звёзд</option>
            </select>
          </div>
        </div>
        
        <div className="category-page__products">
          {products.map((product) => (
            <Card key={product.id} className="category-page__product-card">
              <CardMedia
                src={product.image}
                alt={product.title}
                className="category-page__product-image"
              />
              <CardContent className="category-page__product-content">
                <h3 className="category-page__product-title">{product.title}</h3>
                <div className="category-page__product-price">${product.price}</div>
                <div className="category-page__product-rating">
                  Рейтинг: {product.rating?.rate} ({product.rating?.count} отзывов)
                </div>
                <Button variant="primary" size="small" className="category-page__add-to-cart">
                  В корзину
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
};