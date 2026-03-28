import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import NavBar from './components/NavBar/NavBar';
import ItemListContainer from './components/Items/ItemListContainer';
import ItemDetailContainer from './components/Items/ItemDetailContainer';
import Cart from './components/Cart/Cart';
import CheckoutForm from './components/Checkout/CheckoutForm';
import './index.css';

function App() {

  return (
    <BrowserRouter>
      <CartProvider>
        <NavBar />
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/item/:itemId" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<CheckoutForm />} />
          <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              <h2 style={{ fontFamily: 'Playfair Display, serif', marginBottom: '1rem' }}>Página no encontrada</h2>
              <a href="/" style={{ color: 'var(--accent)' }}>← Volver al inicio</a>
            </div>
          } />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
