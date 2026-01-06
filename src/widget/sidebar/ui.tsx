import React from 'react';
import { Card } from '@shared/ui';
import { useCategories } from '@shared/hooks';
import { useCart } from '@shared/hooks';
import { NavLink } from 'react-router-dom';
import './sidebar.css';

export const Sidebar: React.FC = () => {
  const { categories, loading, error } = useCategories();
  const { totalItems } = useCart();

  return (
    <aside className="sidebar">
      <Card className="sidebar__card">
        <h3 className="sidebar__title">Категории</h3>

        {loading && <div className="sidebar__loading">Загрузка...</div>}

        {error && <div className="sidebar__error">Ошибка: {error}</div>}

        {!loading && !error && categories && categories.length > 0 ? (
          <ul className="sidebar__list">
            {categories.map(category => (
              <li key={category.id} className="sidebar__item">
                <NavLink
                  to={`/category/${category.id}`}
                  className="sidebar__link"
                >
                  {category.name}
                </NavLink>
              </li>
            ))}
          </ul>
        ) : (
          <div className="sidebar__no-categories">Нет доступных категорий</div>
        )}
      </Card>

      <Card className="sidebar__card sidebar__cart-summary">
        <h3 className="sidebar__title">Корзина</h3>
        <div className="sidebar__cart-info">
          <p>Товаров: {totalItems}</p>
          <p>Сумма: ${useCart().totalPrice.toFixed(2)}</p>
        </div>
        <NavLink to="/cart" className="sidebar__cart-link">
          Перейти в корзину
        </NavLink>
      </Card>
    </aside>
  );
};
