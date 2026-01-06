import React from 'react';
import { Container, Button } from '@shared/ui';
import { NavLink } from 'react-router-dom';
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
          <NavLink to="/" className="header__logo">
            Marketplace
          </NavLink>

          <nav className="header__nav">
            <NavLink to="/" className="header__nav-link">
              Главная
            </NavLink>
            <NavLink to="/products" className="header__nav-link">
              Все товары
            </NavLink>
            <NavLink to="/categories" className="header__nav-link">
              Категории
            </NavLink>
          </nav>

          <div className="header__actions">
            <NavLink to="/favorites" className="header__action-link">
              <Button variant="secondary" size="medium">
                Избранное {favoriteIds.length > 0 && `(${favoriteIds.length})`}
              </Button>
            </NavLink>

            <NavLink to="/cart" className="header__action-link">
              <Button variant="primary" size="medium">
                Корзина {cartItemCount > 0 && `(${cartItemCount})`}
              </Button>
            </NavLink>
          </div>
        </div>
      </Container>
    </header>
  );
};
