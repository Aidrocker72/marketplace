import React from 'react';
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  CardHeader,
  Button,
} from '@shared/ui';
import { useProducts } from '@shared/hooks';
import { Link } from 'react-router-dom';
import './main.css';

export const MainPage: React.FC = () => {
  const { products, loading, error, total } = useProducts({
    initialLimit: 8,
  });

  if (loading) {
    return (
      <Container>
        <div className="main-page__loading">Загрузка продуктов...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="main-page__error">Ошибка: {error}</div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="main-page">
        <header className="main-page__header">
          <h1 className="main-page__title">Добро пожаловать на Marketplace</h1>
          <p className="main-page__subtitle">
            Найдите лучшие товары по отличным ценам
          </p>
        </header>

        <section className="main-page__products">
          <h2 className="main-page__section-title">Популярные товары</h2>
          <div className="main-page__products-grid">
            {products.map(product => (
              <Card key={product.id} className="main-page__product-card">
                <CardMedia
                  src={product.image}
                  alt={product.title}
                  className="main-page__product-image"
                />
                <CardHeader
                  title={product.title}
                  className="main-page__product-header"
                />
                <CardContent className="main-page__product-content">
                  <div className="main-page__product-price">
                    ${product.price}
                  </div>
                  <div className="main-page__product-rating">
                    Рейтинг: {product.rating?.rate} ({product.rating?.count}{' '}
                    отзывов)
                  </div>
                </CardContent>
                <div className="main-page__product-actions">
                  <Button variant="primary" size="small">
                    В корзину
                  </Button>
                  <Button variant="secondary" size="small">
                    В избранное
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <div className="main-page__footer">
          <Button variant="primary" size="large">
            Показать все товары
          </Button>
        </div>
      </div>
    </Container>
  );
};
