// src/components/Items/ItemDetail.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import ItemCount from './ItemCount';
import './ItemDetail.css';

const formatPrice = (n) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n);

function ItemDetail({ id, title, price, image, stock, description, category }) {
  const { addItem, isInCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (quantity) => {
    addItem({ id, title, price, image, stock }, quantity);
    setAdded(true);
  };

  const inCart = isInCart(id) || added;

  return (
    <article className="item-detail fade-in">
      <div className="item-detail__img-wrap">
        <img src={image} alt={title} className="item-detail__img" />
      </div>

      <div className="item-detail__info">
        <span className="item-detail__category">{category}</span>
        <h1 className="item-detail__title">{title}</h1>
        <p className="item-detail__price">{formatPrice(price)}</p>
        <p className="item-detail__desc">{description}</p>

        <div className="item-detail__stock">
          {stock > 0
            ? <span className="item-detail__stock--ok">Stock disponible: {stock} unidades</span>
            : <span className="item-detail__stock--out">Sin stock</span>}
        </div>

        {stock === 0 ? (
          <p className="item-detail__nostock">Este producto no está disponible actualmente.</p>
        ) : inCart ? (
          <div className="item-detail__added">
            <span>✓ Agregado al carrito</span>
            <Link to="/cart" className="item-detail__go-cart">Ver carrito →</Link>
          </div>
        ) : (
          <ItemCount stock={stock} onAdd={handleAdd} />
        )}
      </div>
    </article>
  );
}

export default ItemDetail;
