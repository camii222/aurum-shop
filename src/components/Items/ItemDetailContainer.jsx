// src/components/Items/ItemDetailContainer.jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import ItemDetail from './ItemDetail';
import './ItemDetailContainer.css';

function ItemDetailContainer() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    const ref = doc(db, 'products', itemId);
    getDoc(ref)
      .then(snap => {
        if (snap.exists()) {
          setItem({ id: snap.id, ...snap.data() });
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading) {
    return <div className="loader"><div className="loader__ring" /></div>;
  }

  if (error || !item) {
    return (
      <div className="idc__error">
        <p>Producto no encontrado.</p>
        <Link to="/" className="idc__back">← Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="idc__breadcrumb">
        <Link to="/">Catálogo</Link>
        <span>/</span>
        <Link to={`/category/${item.category}`}>{item.category}</Link>
        <span>/</span>
        <span>{item.title}</span>
      </div>
      <ItemDetail {...item} />
    </div>
  );
}

export default ItemDetailContainer;
