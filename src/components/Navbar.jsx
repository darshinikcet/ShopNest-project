import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M4 5h2l1.4 9.1a2 2 0 0 0 2 1.7h7.8a2 2 0 0 0 1.9-1.4L21 8H7" />
      <circle cx="10" cy="19" r="1" />
      <circle cx="18" cy="19" r="1" />
    </svg>
  )
}

export default function Navbar() {
  const { itemCount } = useCart()

  return (
    <header className="site-header">
      <div className="page-width nav-inner">
        <Link to="/" className="brand" aria-label="ShopNest home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>ShopNest</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end>
            Shop
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link cart-link active' : 'nav-link cart-link'}>
            <CartIcon />
            <span>Cart</span>
            <span className="cart-badge" aria-label={`${itemCount} items in cart`}>{itemCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
