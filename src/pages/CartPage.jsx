import { Link } from 'react-router-dom'
import { EmptyCartState } from '../components/FeedbackState'
import RatingStars from '../components/RatingStars'
import { useCart } from '../context/CartContext'
import { formatCategory, formatCurrency } from '../utils/format'

export default function CartPage() {
  const {
    items,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart()

  if (!items.length) {
    return (
      <div className="page-width cart-page">
        <div className="page-heading compact-heading">
          <p className="eyebrow">Your shortlist</p>
          <h1>Shopping cart</h1>
        </div>
        <EmptyCartState />
      </div>
    )
  }

  return (
    <div className="page-width cart-page">
      <div className="page-heading compact-heading">
        <p className="eyebrow">Your shortlist</p>
        <h1>Shopping cart</h1>
      </div>
      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {items.map(({ product, quantity }) => (
            <article className="cart-item" key={product.id}>
              <Link to={`/product/${product.id}`} className="cart-item-image-wrap">
                <img src={product.image} alt={product.title} className="cart-item-image" />
              </Link>
              <div className="cart-item-main">
                <div className="cart-item-copy">
                  <span className="eyebrow">{formatCategory(product.category)}</span>
                  <h2><Link to={`/product/${product.id}`}>{product.title}</Link></h2>
                  <RatingStars rating={product.rating.rate} />
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-control" aria-label={`Quantity for ${product.title}`}>
                    <button type="button" onClick={() => decreaseQuantity(product.id)} aria-label={`Decrease quantity of ${product.title}`}>−</button>
                    <span aria-live="polite">{quantity}</span>
                    <button type="button" onClick={() => increaseQuantity(product.id)} aria-label={`Increase quantity of ${product.title}`}>+</button>
                  </div>
                  <div className="cart-item-total">
                    <span>{formatCurrency(product.price * quantity)}</span>
                    <small>{formatCurrency(product.price)} each</small>
                  </div>
                  <button className="remove-button" type="button" onClick={() => removeFromCart(product.id)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </section>
        <aside className="cart-summary">
          <p className="eyebrow">Order summary</p>
          <div className="summary-row"><span>Items</span><span>{items.reduce((total, item) => total + item.quantity, 0)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>Free</span></div>
          <div className="summary-total"><span>Total</span><strong>{formatCurrency(cartTotal)}</strong></div>
          <button className="button button-dark checkout-button" type="button" disabled>Checkout coming soon</button>
          <Link to="/" className="continue-link">Continue shopping <span aria-hidden="true">→</span></Link>
        </aside>
      </div>
    </div>
  )
}
