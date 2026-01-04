import React, { useEffect, useState } from 'react';
import { Container, Card, CardContent, CardMedia, Button } from '@shared/ui';
import { useProducts, useCategories } from '@shared/hooks';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import './category.css';
import { ProductCard } from '@feature/product-card';

export const CategoryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '12');

  const {
    products,
    loading,
    error,
    total,
    filters,
    updateFilters,
    updatePage,
  } = useProducts({
    initialFilters: { category: id },
    initialPage: page,
    initialLimit: limit,
  });

  const [tempMinPrice, setTempMinPrice] = useState(filters.minPrice || '');
  const [tempMaxPrice, setTempMaxPrice] = useState(filters.maxPrice || '');
  const [tempMinRating, setTempMinRating] = useState(filters.minRating || '');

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

  const {
    categories,
    loading: categoriesLoading,
    fetchCategories,
  } = useCategories();
  const category = categories.find(cat => cat.id === id);

  // Обновляем фильтры при изменении категории
  useEffect(() => {
    updateFilters({ category: id });
  }, [id]); // Убираем updateFilters из зависимостей, чтобы избежать бесконечного цикла

  if (loading) {
    return (
      <Container>
        <div className="category-page__loading">Загрузка товаров...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="category-page__error">Ошибка: {error}</div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="category-page">
        <h1 className="category-page__title">
          {category ? category.name : `Категория: ${id}`}
        </h1>

        {categoriesLoading && (
          <div className="category-page__subcategories-loading">
            Загрузка категорий...
          </div>
        )}

        {!categoriesLoading && categories.length > 0 && (
          <div className="category-page__subcategories">
            <h2 className="category-page__subcategories-title">
              Другие категории
            </h2>
            <div className="category-page__subcategories-list">
              {categories
                .filter(cat => cat.id !== id)
                .slice(0, 5)
                .map(cat => (
                  <Link key={cat.id} to={`/category/${cat.id}`}>
                    <Button variant="secondary" size="small">
                      {cat.name}
                    </Button>
                  </Link>
                ))}
            </div>
          </div>
        )}

        <div className="category-page__filters">
          <div className="category-page__price-rating-filters">
            <div className="category-page__price-filter">
              <label>Цена:</label>
              <div className="category-page__price-range">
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

            <div className="category-page__rating-filter">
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

            <div className="category-page__filter-actions">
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

        <div className="category-page__products">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {total > limit && (
          <div className="category-page__pagination">
            <div className="category-page__pagination-info">
              Показано {(page - 1) * limit + products.length} из {total} товаров
            </div>
            <div className="category-page__pagination-controls">
              {page > 1 && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearchParams({
                      page: (page - 1).toString(),
                      limit: limit.toString(),
                    });
                    updatePage(page - 1);
                  }}
                >
                  Назад
                </Button>
              )}
              <span className="category-page__pagination-current">
                Страница {page} из {Math.ceil(total / limit)}
              </span>
              {page < Math.ceil(total / limit) && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearchParams({
                      page: (page + 1).toString(),
                      limit: limit.toString(),
                    });
                    updatePage(page + 1);
                  }}
                >
                  Вперед
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </Container>
  );
};
