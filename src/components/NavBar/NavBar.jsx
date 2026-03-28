// src/components/NavBar/NavBar.jsx
import { NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';
import './NavBar.css';

const categories = [
  { path: '/category/relojes', label: 'Relojes' },
  { path: '/category/joyeria', label: 'Joyería' },
  { path: '/category/accesorios', label: 'Accesorios' },
];

function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <span className="navbar__brand-serif">AURUM</span>
          <span className="navbar__brand-thin">SHOP</span>
        </NavLink>

        <nav className="navbar__nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'navbar__link navbar__link--active' : 'navbar__link'}>
            Todo
          </NavLink>
          {categories.map(cat => (
            <NavLink
              key={cat.path}
              to={cat.path}
              className={({ isActive }) => isActive ? 'navbar__link navbar__link--active' : 'navbar__link'}
            >
              {cat.label}
            </NavLink>
          ))}
        </nav>

        <CartWidget />
      </div>
    </header>
  );
}

export default NavBar;
