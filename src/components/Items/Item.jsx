// src/components/Items/Item.jsx
import { Link } from 'react-router-dom';
import './Item.css';

const formatPrice = (n) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n);

function Item({ id, title, price, image, stock, category }) {
  return (
    <article className="item-card fade-in">
      <Link to={`/item/${id}`} className="item-card__img-wrap">
        <img src={image} alt={title} className="item-card__img" loading="lazy" />
        {stock === 0 && <span className="item-card__badge item-card__badge--out">Sin stock</span>}
        {stock > 0 && stock <= 3 && <span className="item-card__badge item-card__badge--low">Últimas unidades</span>}
      </Link>
      <div className="item-card__body">
        <span className="item-card__category">{category}</span>
        <h3 className="item-card__title">{title}</h3>
        <p className="item-card__price">{formatPrice(price)}</p>
        <Link to={`/item/${id}`} className="item-card__btn">Ver detalle</Link>
      </div>
    </article>
  );
}

export default Item;
