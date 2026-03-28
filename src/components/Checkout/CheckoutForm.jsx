// src/components/Checkout/CheckoutForm.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp, writeBatch, doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useCart } from '../../context/CartContext';
import './CheckoutForm.css';

const EMPTY_FORM = { name: '', lastname: '', email: '', emailConfirm: '', phone: '' };

function CheckoutForm() {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Ingresá tu nombre.';
    if (!form.lastname.trim()) e.lastname = 'Ingresá tu apellido.';
    if (!form.email.includes('@')) e.email = 'Email inválido.';
    if (form.email !== form.emailConfirm) e.emailConfirm = 'Los emails no coinciden.';
    if (form.phone.length < 7) e.phone = 'Teléfono inválido.';
    return e;
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(err => ({ ...err, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const batch = writeBatch(db);

      // Verificar stock y descontar
      for (const item of cartItems) {
        const ref = doc(db, 'products', item.id);
        const snap = await getDoc(ref);
        if (!snap.exists()) throw new Error(`Producto ${item.title} no encontrado.`);
        const currentStock = snap.data().stock;
        if (currentStock < item.quantity) throw new Error(`Stock insuficiente para ${item.title}.`);
        batch.update(ref, { stock: currentStock - item.quantity });
      }

      await batch.commit();

      // Crear orden
      const orderRef = await addDoc(collection(db, 'orders'), {
        buyer: {
          name: `${form.name} ${form.lastname}`,
          email: form.email,
          phone: form.phone,
        },
        items: cartItems.map(i => ({
          id: i.id,
          title: i.title,
          quantity: i.quantity,
          price: i.price,
        })),
        total: getTotalPrice(),
        date: serverTimestamp(),
        status: 'generada',
      });

      setOrderId(orderRef.id);
      clearCart();
    } catch (err) {
      setErrors({ submit: err.message || 'Error al procesar la compra. Intentá de nuevo.' });
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="checkout__success fade-in">
        <div className="checkout__success-icon">✓</div>
        <h2>¡Compra confirmada!</h2>
        <p>Gracias por tu compra. Tu orden fue registrada con éxito.</p>
        <div className="checkout__order-id">
          <span>ID de tu orden</span>
          <code>{orderId}</code>
        </div>
        <p className="checkout__success-note">
          Guardá este código. Te enviaremos un email a <strong>{form.email}</strong> con los detalles.
        </p>
        <button className="checkout__home-btn" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <main className="checkout fade-in">
      <div className="checkout__header">
        <h1 className="checkout__title">Finalizar compra</h1>
      </div>

      <form className="checkout__form" onSubmit={handleSubmit} noValidate>
        <section className="checkout__section">
          <h2 className="checkout__section-title">Datos del comprador</h2>

          <div className="checkout__row">
            <div className="checkout__field">
              <label>Nombre *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Juan" />
              {errors.name && <span className="checkout__error">{errors.name}</span>}
            </div>
            <div className="checkout__field">
              <label>Apellido *</label>
              <input name="lastname" value={form.lastname} onChange={handleChange} placeholder="García" />
              {errors.lastname && <span className="checkout__error">{errors.lastname}</span>}
            </div>
          </div>

          <div className="checkout__field">
            <label>Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="tu@email.com" />
            {errors.email && <span className="checkout__error">{errors.email}</span>}
          </div>

          <div className="checkout__field">
            <label>Confirmar email *</label>
            <input name="emailConfirm" type="email" value={form.emailConfirm} onChange={handleChange} placeholder="tu@email.com" />
            {errors.emailConfirm && <span className="checkout__error">{errors.emailConfirm}</span>}
          </div>

          <div className="checkout__field">
            <label>Teléfono *</label>
            <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+54 11 1234-5678" />
            {errors.phone && <span className="checkout__error">{errors.phone}</span>}
          </div>
        </section>

        <section className="checkout__section">
          <h2 className="checkout__section-title">Resumen del pedido</h2>
          <div className="checkout__items">
            {cartItems.map(item => (
              <div key={item.id} className="checkout__item-row">
                <span>{item.title} <em>×{item.quantity}</em></span>
                <span>
                  {new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="checkout__item-row checkout__item-row--total">
              <span>Total</span>
              <span>
                {new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(getTotalPrice())}
              </span>
            </div>
          </div>
        </section>

        {errors.submit && <p className="checkout__error checkout__error--submit">{errors.submit}</p>}

        <button type="submit" className="checkout__submit" disabled={loading}>
          {loading ? 'Procesando…' : 'Confirmar compra'}
        </button>
      </form>
    </main>
  );
}

export default CheckoutForm;
