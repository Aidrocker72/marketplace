import React from 'react';
import { Container, Button } from '@shared/ui';
import { Link } from 'react-router-dom';
import { useCart } from '@shared/hooks';
import { useFavorites } from '@shared/hooks';
import './header.css';

export const Header: React.FC = () => {
  const { totalItems: cartItemCount } = useCart();
  const { favoriteIds } = useFavorites();

  return (
    <header className="header">
      <Container>
        <div className="header__content">
          <Link to="/" className="header__logo">
            Marketplace
          </Link>

          <nav className="header__nav">
            <Link to="/" className="header__nav-link">
              Главная
            </Link>
            <Link to="/products" className="header__nav-link">
              Все товары
            </Link>
            <Link to="/categories" className="header__nav-link">
              Категории
            </Link>
          </nav>

          <div className="header__actions">
            <Link to="/favorites" className="header__action-link">
              <Button variant="secondary" size="medium">
                Избранное {favoriteIds.length > 0 && `(${favoriteIds.length})`}
              </Button>
            </Link>

            <Link to="/cart" className="header__action-link">
              <Button variant="primary" size="medium">
                Корзина {cartItemCount > 0 && `(${cartItemCount})`}
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
};
