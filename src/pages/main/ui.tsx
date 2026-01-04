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
import './main.css';
import { useCart } from '@shared/hooks';
import { useFavorites } from '@shared/hooks';
import { Link } from 'react-router-dom';
import { Sidebar } from '@widget/sidebar';
import { ProductCard } from '@feature/product-card';

export const MainPage: React.FC = () => {
  const { products, loading, error, total } = useProducts({
    initialLimit: 8,
  });

  // Эти хуки теперь используются в ProductCard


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
        <div className="main-page__layout">
          <div className="main-page__sidebar">
            <Sidebar />
          </div>

          <div className="main-page__content">
            <header className="main-page__header">
              <h1 className="main-page__title">
                Добро пожаловать на Marketplace
              </h1>
              <p className="main-page__subtitle">
                Найдите лучшие товары по отличным ценам
              </p>
            </header>

            <section className="main-page__products">
              <h2 className="main-page__section-title">Популярные товары</h2>
              <div className="main-page__products-grid">
                {products && products.length > 0 ? (
                  products.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <div className="main-page__no-products">
                    Нет доступных товаров
                  </div>
                )}
              </div>
            </section>

            <div className="main-page__footer">
              <Link to="/products">
                <Button variant="primary" size="large">
                  Перейти к каталогу товаров
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};
