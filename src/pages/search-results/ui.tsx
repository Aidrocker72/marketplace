import React, { useState } from 'react';
import { Container, Card, CardContent, CardMedia, Button, Input } from '@shared/ui';
import { useProducts } from '@shared/hooks';
import './search-results.css';

export const SearchResultsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { products, loading, error, fetchProducts } = useProducts();

  const handleSearch = () => {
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
        <div className="search-results-page__loading">
          Поиск товаров...
        </div>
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
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Поиск товаров..."
            fullWidth
          />
          <Button variant="primary" onClick={handleSearch}>
            Найти
          </Button>
        </div>
        
        {error && (
          <div className="search-results-page__error">
            Ошибка: {error}
          </div>
        )}
        
        <div className="search-results-page__results">
          {products.length > 0 ? (
            <div className="search-results-page__products">
              {products.map((product) => (
                <Card key={product.id} className="search-results-page__product-card">
                  <CardMedia
                    src={product.image}
                    alt={product.title}
                    className="search-results-page__product-image"
                  />
                  <CardContent className="search-results-page__product-content">
                    <h3 className="search-results-page__product-title">{product.title}</h3>
                    <div className="search-results-page__product-price">${product.price}</div>
                    <div className="search-results-page__product-rating">
                      Рейтинг: {product.rating?.rate} ({product.rating?.count} отзывов)
                    </div>
                    <Button variant="primary" size="small" className="search-results-page__add-to-cart">
                      В корзину
                    </Button>
                  </CardContent>
                </Card>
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