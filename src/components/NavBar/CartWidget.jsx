// src/components/NavBar/CartWidget.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartWidget.css';

function CartWidget() {
  const { getTotalQuantity } = useCart();
  const qty = getTotalQuantity();

  return (
    <Link to="/cart" className="cart-widget" aria-label="Ver carrito">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 01-8 0"/>
      </svg>
      {qty > 0 && <span className="cart-widget__badge">{qty}</span>}
    </Link>
  );
}

export default CartWidget;
