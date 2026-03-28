// src/components/Cart/Cart.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import './Cart.css';

const formatPrice = (n) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n);

function Cart() {
  const { cartItems, clearCart, getTotalPrice, getTotalQuantity } = useCart();

  if (!cartItems.length) {
    return (
      <div className="cart cart--empty fade-in">
        <div className="cart__empty-icon">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
        </div>
        <h2>Tu carrito está vacío</h2>
        <p>Explorá nuestro catálogo y encontrá algo que te guste.</p>
        <Link to="/" className="cart__shop-btn">Ver productos</Link>
      </div>
    );
  }

  return (
    <main className="cart fade-in">
      <div className="cart__header">
        <h1 className="cart__title">Tu carrito</h1>
        <button className="cart__clear" onClick={clearCart}>Vaciar carrito</button>
      </div>

      <div className="cart__layout">
        <div className="cart__items">
          {cartItems.map(item => <CartItem key={item.id} {...item} />)}
        </div>

        <aside className="cart__summary">
          <h3 className="cart__summary-title">Resumen</h3>
          <div className="cart__summary-row">
            <span>Productos ({getTotalQuantity()})</span>
            <span>{formatPrice(getTotalPrice())}</span>
          </div>
          <div className="cart__summary-row cart__summary-row--total">
            <span>Total</span>
            <span>{formatPrice(getTotalPrice())}</span>
          </div>
          <Link to="/checkout" className="cart__checkout-btn">
            Finalizar compra
          </Link>
          <Link to="/" className="cart__continue">← Seguir comprando</Link>
        </aside>
      </div>
    </main>
  );
}

export default Cart;
