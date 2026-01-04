import React, { useState } from 'react';
import { Container, Button } from '@shared/ui';
import { ProductCard } from '@feature/product-card';
import { useProducts } from '@shared/hooks';
import { Link } from 'react-router-dom';
import './products.css';

export const ProductsPage: React.FC = () => {
  const {
    products,
    loading,
    error,
    total,
    page,
    limit,
    filters,
    updatePage,
    updateFilters,
  } = useProducts({
    initialLimit: 12,
  });

  const [tempMinPrice, setTempMinPrice] = useState(filters.minPrice || '');
  const [tempMaxPrice, setTempMaxPrice] = useState(filters.maxPrice || '');
  const [tempMinRating, setTempMinRating] = useState(filters.minRating || '');

  const totalPages = Math.ceil(total / limit);

  const handleApplyFilters = () => {
    updateFilters({
      ...filters,
      minPrice:
        tempMinPrice !== '' && !isNaN(Number(tempMinPrice))
          ? Number(tempMinPrice)
          : undefined,
      maxPrice:
        tempMaxPrice !== '' && !isNaN(Number(tempMaxPrice))
          ? Number(tempMaxPrice)
          : undefined,
      minRating:
        tempMinRating !== '' && !isNaN(Number(tempMinRating))
          ? Number(tempMinRating)
          : undefined,
    });
  };

  const handleResetFilters = () => {
    setTempMinPrice('');
    setTempMaxPrice('');
    setTempMinRating('');
    updateFilters({
      ...filters,
      minPrice: undefined,
      maxPrice: undefined,
      minRating: undefined,
    });
  };

  if (loading) {
    return (
      <Container>
        <div className="products-page__loading">Загрузка товаров...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="products-page__error">Ошибка: {error}</div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="products-page">
        <h1 className="products-page__title">Каталог товаров</h1>

        <div className="products-page__controls">
          <div className="products-page__category-filters">
            <Button
              variant={
                filters.category === 'electronics' ? 'primary' : 'secondary'
              }
              size="small"
              onClick={() => updateFilters({ category: 'electronics' })}
            >
              Электроника
            </Button>
            <Button
              variant={
                filters.category === 'jewelery' ? 'primary' : 'secondary'
              }
              size="small"
              onClick={() => updateFilters({ category: 'jewelery' })}
            >
              Ювелирные изделия
            </Button>
            <Button
              variant={
                filters.category === 'men-clothing' ? 'primary' : 'secondary'
              }
              size="small"
              onClick={() => updateFilters({ category: 'men-clothing' })}
            >
              Мужская одежда
            </Button>
            <Button
              variant={
                filters.category === 'women-clothing' ? 'primary' : 'secondary'
              }
              size="small"
              onClick={() => updateFilters({ category: 'women-clothing' })}
            >
              Женская одежда
            </Button>
            <Button
              variant={!filters.category ? 'primary' : 'secondary'}
              size="small"
              onClick={() => updateFilters({ category: undefined })}
            >
              Все категории
            </Button>
          </div>

          <div className="products-page__price-rating-filters">
            <div className="products-page__price-filter">
              <label>Цена:</label>
              <div className="products-page__price-range">
                <input
                  type="number"
                  placeholder="Мин. цена"
                  value={tempMinPrice}
                  onChange={e => setTempMinPrice(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Макс. цена"
                  value={tempMaxPrice}
                  onChange={e => setTempMaxPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="products-page__rating-filter">
              <label>Мин. рейтинг:</label>
              <select
                value={tempMinRating}
                onChange={e => setTempMinRating(e.target.value)}
              >
                <option value="">Любой</option>
                <option value="1">1 звезда</option>
                <option value="2">2 звезды</option>
                <option value="3">3 звезды</option>
                <option value="4">4 звезды</option>
                <option value="5">5 звёзд</option>
              </select>
            </div>

            <div className="products-page__filter-actions">
              <Button
                variant="primary"
                size="small"
                onClick={handleApplyFilters}
              >
                Применить фильтры
              </Button>
              <Button
                variant="secondary"
                size="small"
                onClick={handleResetFilters}
              >
                Сбросить
              </Button>
            </div>
          </div>
        </div>

        <div className="products-page__list">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="products-page__pagination">
            <Button
              variant="secondary"
              size="small"
              onClick={() => updatePage(page - 1)}
              disabled={page <= 1}
            >
              Назад
            </Button>
            <span className="products-page__pagination-info">
              Страница {page} из {totalPages}
            </span>
            <Button
              variant="secondary"
              size="small"
              onClick={() => updatePage(page + 1)}
              disabled={page >= totalPages}
            >
              Вперед
            </Button>
          </div>
        )}
      </div>
    </Container>
  );
};
