import React, { useState, useEffect } from 'react';
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Button,
  Input,
} from '@shared/ui';
import { useProducts } from '@shared/hooks';
import { useSearchParams } from 'react-router-dom';
import './search-results.css';
import { ProductCard } from '@feature/product-card';

export const SearchResultsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading, error, fetchProducts } = useProducts();

  useEffect(() => {
    const query = searchParams.get('q') || '';
    setSearchQuery(query);
    if (query) {
      fetchProducts({ q: query });
    }
  }, [searchParams, fetchProducts]);

  const handleSearch = () => {
    setSearchParams({ q: searchQuery });
    fetchProducts({ q: searchQuery });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  if (loading) {
    return (
      <Container>
        <div className="search-results-page__loading">Поиск товаров...</div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="search-results-page">
        <h1 className="search-results-page__title">Результаты поиска</h1>

        <div className="search-results-page__search-bar">
          <Input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Поиск товаров..."
            fullWidth
          />
          <Button variant="primary" onClick={handleSearch}>
            Найти
          </Button>
        </div>

        {error && (
          <div className="search-results-page__error">Ошибка: {error}</div>
        )}

        <div className="search-results-page__results">
          {products.length > 0 ? (
            <div className="search-results-page__products">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="search-results-page__no-results">
              <p>По вашему запросу "{searchQuery}" ничего не найдено</p>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};
