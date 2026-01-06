import React from 'react';
import { Container, Card, CardContent, Button } from '@shared/ui';
import { useCategories } from '@shared/hooks';
import { NavLink } from 'react-router-dom';
import './categories.css';

export const CategoriesPage: React.FC = () => {
  const { categories, loading, error } = useCategories();

  if (loading) {
    return (
      <Container>
        <div className="categories-page__loading">Загрузка категорий...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="categories-page__error">Ошибка: {error}</div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="categories-page">
        <h1 className="categories-page__title">Категории товаров</h1>

        <div className="categories-page__list">
          {categories.map(category => (
            <Card key={category.id} className="categories-page__category-card">
              <CardContent className="categories-page__category-content">
                <NavLink
                  to={`/category/${category.id}`}
                  className="categories-page__category-link"
                >
                  <h3 className="categories-page__category-name">
                    {category.name}
                  </h3>
                  <p className="categories-page__category-description">
                    {category.description}
                  </p>
                  <p className="categories-page__category-count">
                    Товаров: {category.productCount || 'N/A'}
                  </p>
                </NavLink>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
};
