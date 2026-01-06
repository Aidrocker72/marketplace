import React, { useState, useEffect } from 'react';
import { Container, Card, CardContent, CardMedia, Button } from '@shared/ui';
import { useFavorites } from '@shared/hooks';
import { useCart } from '@shared/hooks';
import { NavLink } from 'react-router-dom';
import { useProducts } from '@shared/hooks';
import { IProduct } from '@types';
import './favorites.css';

export const FavoritesPage: React.FC = () => {
  const { favoriteIds, toggleFavorite, removeFavorite } = useFavorites();
  const { addItem } = useCart();

  // Используем хук для получения продуктов по ID избранного
  const { fetchProductsByIds } = useProducts();
  const [favoriteProducts, setFavoriteProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (favoriteIds.length > 0) {
      const loadFavoriteProducts = async () => {
        try {
          setLoading(true);
          setError(null);
          const products = await fetchProductsByIds(favoriteIds);
          setFavoriteProducts(products);
        } catch (err) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load favorite products'
          );
        } finally {
          setLoading(false);
        }
      };

      loadFavoriteProducts();
    } else {
      setFavoriteProducts([]);
      setLoading(false);
    }
  }, [favoriteIds, fetchProductsByIds]);

  if (loading) {
    return (
      <Container>
        <div className="favorites-page">
          <h1 className="favorites-page__title">Избранные товары</h1>
          <p>Загрузка избранных товаров...</p>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="favorites-page">
          <h1 className="favorites-page__title">Избранные товары</h1>
          <p>Ошибка загрузки избранных товаров: {error}</p>
        </div>
      </Container>
    );
  }

  if (favoriteProducts.length === 0) {
    return (
      <Container>
        <div className="favorites-page">
          <h1 className="favorites-page__title">Избранные товары</h1>
          <div className="favorites-page__empty">
            <p>У вас пока нет избранных товаров</p>
            <Button variant="primary" size="large">
              <NavLink to="/" className="favorites-page__link">
                Перейти к покупкам
              </NavLink>
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="favorites-page">
        <h1 className="favorites-page__title">
          Избранные товары ({favoriteProducts.length})
        </h1>

        <div className="favorites-page__items">
          {favoriteProducts.map(product => (
            <Card key={product.id} className="favorites-page__item-card">
              <NavLink
                to={`/product/${product.id}`}
                className="favorites-page__item-image-link"
              >
                <CardMedia
                  src={product.image}
                  alt={product.title}
                  className="favorites-page__item-image"
                />
              </NavLink>

              <CardContent className="favorites-page__item-content">
                <div className="favorites-page__item-details">
                  <NavLink
                    to={`/product/${product.id}`}
                    className="favorites-page__item-title-link"
                  >
                    <h3 className="favorites-page__item-title">
                      {product.title}
                    </h3>
                  </NavLink>
                  <p className="favorites-page__item-price">${product.price}</p>
                </div>

                <div className="favorites-page__item-actions">
                  <Button
                    variant="primary"
                    size="small"
                    onClick={e => {
                      e.preventDefault();
                      addItem(product);
                    }}
                    className="favorites-page__add-to-cart"
                  >
                    В корзину
                  </Button>

                  <Button
                    variant="danger"
                    size="small"
                    onClick={e => {
                      e.preventDefault();
                      removeFavorite(product.id);
                    }}
                    className="favorites-page__remove-favorite"
                  >
                    Убрать из избранного
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
};
