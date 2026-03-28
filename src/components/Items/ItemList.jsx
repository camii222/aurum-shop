// src/components/Items/ItemList.jsx
import Item from './Item';
import './ItemList.css';

function ItemList({ items }) {
  if (!items.length) {
    return (
      <div className="item-list__empty">
        <p>No se encontraron productos en esta categoría.</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {items.map(item => <Item key={item.id} {...item} />)}
    </div>
  );
}

export default ItemList;
