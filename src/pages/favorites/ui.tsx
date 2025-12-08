import React from 'react';
import { Container, Card, CardContent, CardMedia, Button } from '@shared/ui';
import { useFavorites } from '@shared/hooks';
import { useCart } from '@shared/hooks';
import { Link } from 'react-router-dom';
import './favorites.css';

export const FavoritesPage: React.FC = () => {
  const { 
    favoriteIds, 
    toggleFavorite, 
    removeFavorite 
  } = useFavorites();
  
  const { addItem } = useCart();

  // В реальном приложении здесь будет логика получения продуктов по ID избранных
  // Пока отображаем пустую страницу или сообщение
  const hasFavorites = favoriteIds.length > 0;

  if (!hasFavorites) {
    return (
      <Container>
        <div className="favorites-page">
          <h1 className="favorites-page__title">Избранные товары</h1>
          <div className="favorites-page__empty">
            <p>У вас пока нет избранных товаров</p>
            <Button variant="primary" size="large">
              <Link to="/" className="favorites-page__link">Перейти к покупкам</Link>
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="favorites-page">
        <h1 className="favorites-page__title">Избранные товары ({favoriteIds.length})</h1>
        
        <div className="favorites-page__items">
          {favoriteIds.map((productId) => (
            <Card key={productId} className="favorites-page__item-card">
              <CardContent className="favorites-page__item-content">
                <div className="favorites-page__item-image">
                  {/* В реальном приложении здесь будет изображение товара */}
                  <div className="favorites-page__image-placeholder">Изображение</div>
                </div>
                
                <div className="favorites-page__item-details">
                  <h3 className="favorites-page__item-title">Название товара {productId}</h3>
                  <p className="favorites-page__item-price">$99.99</p>
                </div>
                
                <div className="favorites-page__item-actions">
                  <Button 
                    variant="primary" 
                    size="small"
                    onClick={() => {
                      // В реальном приложении здесь будет добавление в корзину
                      console.log('Добавить в корзину');
                    }}
                    className="favorites-page__add-to-cart"
                  >
                    В корзину
                  </Button>
                  
                  <Button 
                    variant="danger" 
                    size="small"
                    onClick={() => removeFavorite(productId)}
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