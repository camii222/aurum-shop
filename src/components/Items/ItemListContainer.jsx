// src/components/Items/ItemListContainer.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase/config';
import ItemList from './ItemList';
import './ItemListContainer.css';

function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const ref = collection(db, 'products');
    const q = categoryId ? query(ref, where('category', '==', categoryId)) : ref;

    getDocs(q)
      .then(snap => {
        const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setItems(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [categoryId]);

  const title = categoryId
    ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1)
    : 'Todos los productos';

  return (
    <main className="ilc">
      <div className="ilc__header">
        <h1 className="ilc__title">{title}</h1>
        {!loading && <span className="ilc__count">{items.length} producto{items.length !== 1 ? 's' : ''}</span>}
      </div>

      {loading ? (
        <div className="loader"><div className="loader__ring" /></div>
      ) : (
        <ItemList items={items} />
      )}
    </main>
  );
}

export default ItemListContainer;
