// src/components/Cart/CartItem.jsx
import { useCart } from '../../context/CartContext';
import './CartItem.css';

const formatPrice = (n) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n);

function CartItem({ id, title, price, image, quantity }) {
  const { removeItem } = useCart();

  return (
    <div className="cart-item">
      <img src={image} alt={title} className="cart-item__img" />
      <div className="cart-item__info">
        <p className="cart-item__title">{title}</p>
        <p className="cart-item__unit">{formatPrice(price)} c/u</p>
      </div>
      <div className="cart-item__qty">x{quantity}</div>
      <div className="cart-item__subtotal">{formatPrice(price * quantity)}</div>
      <button
        className="cart-item__remove"
        onClick={() => removeItem(id)}
        aria-label="Eliminar"
      >
        ×
      </button>
    </div>
  );
}

export default CartItem;
