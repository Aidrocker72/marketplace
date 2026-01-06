import React from 'react';
import { Container, Card, CardContent, Button } from '@shared/ui';
import { useCart } from '@shared/hooks';
import { NavLink } from 'react-router-dom';
import './cart.css';

export const CartPage: React.FC = () => {
  const {
    items,
    totalItems,
    totalPrice,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <Container>
        <div className="cart-page">
          <h1 className="cart-page__title">Ваша корзина пуста</h1>
          <p className="cart-page__empty-text">
            Добавьте товары в корзину, чтобы увидеть их здесь
          </p>
          <NavLink to="/">
            <Button variant="primary" size="large">
              Перейти к покупкам
            </Button>
          </NavLink>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="cart-page">
        <h1 className="cart-page__title">
          Корзина ({totalItems}{' '}
          {totalItems === 1 ? 'товар' : totalItems < 5 ? 'товара' : 'товаров'})
        </h1>

        <div className="cart-page__items">
          {items.map(item => (
            <Card key={item.product.id} className="cart-page__item-card">
              <CardContent className="cart-page__item-content">
                <NavLink
                  to={`/product/${item.product.id}`}
                  className="cart-page__item-image-link"
                >
                  <div className="cart-page__item-image">
                    <img src={item.product.image} alt={item.product.title} />
                  </div>
                </NavLink>

                <div className="cart-page__item-details">
                  <h3 className="cart-page__item-title">
                    {item.product.title}
                  </h3>
                  <p className="cart-page__item-price">${item.product.price}</p>
                </div>

                <div className="cart-page__item-quantity">
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                  >
                    -
                  </Button>
                  <span className="cart-page__quantity">{item.quantity}</span>
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                  >
                    +
                  </Button>
                </div>

                <div className="cart-page__item-total">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>

                <Button
                  variant="danger"
                  size="small"
                  onClick={() => removeItem(item.product.id)}
                  className="cart-page__remove-btn"
                >
                  Удалить
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="cart-page__summary">
          <div className="cart-page__summary-item">
            <span>Всего товаров:</span>
            <span>{totalItems}</span>
          </div>
          <div className="cart-page__summary-item">
            <span>Общая стоимость:</span>
            <span className="cart-page__total-price">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="cart-page__actions">
          <Button
            variant="secondary"
            size="large"
            onClick={clearCart}
            className="cart-page__clear-btn"
          >
            Очистить корзину
          </Button>
          <Button
            variant="success"
            size="large"
            className="cart-page__checkout-btn"
          >
            Оформить заказ
          </Button>
        </div>
      </div>
    </Container>
  );
};
