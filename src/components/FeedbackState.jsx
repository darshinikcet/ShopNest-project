import { Link } from 'react-router-dom'

export function LoadingState({ label = 'Loading products' }) {
  return (
    <div className="feedback-state" role="status" aria-live="polite">
      <span className="loader" aria-hidden="true" />
      <p>{label}…</p>
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="feedback-state error-state" role="alert">
      <span className="feedback-icon" aria-hidden="true">!</span>
      <h2>We couldn’t load that right now.</h2>
      <p>{message || 'Please check your connection and try again.'}</p>
      {onRetry ? <button className="button button-dark" type="button" onClick={onRetry}>Try again</button> : null}
    </div>
  )
}

export function EmptySearchState() {
  return (
    <div className="feedback-state compact-state">
      <span className="feedback-icon pale-icon" aria-hidden="true">⌕</span>
      <h2>No products match those filters.</h2>
      <p>Try a different search term or category.</p>
    </div>
  )
}

export function EmptyCartState() {
  return (
    <div className="feedback-state empty-cart-state">
      <span className="feedback-icon pale-icon" aria-hidden="true">♡</span>
      <h2>Your cart is waiting for a good find.</h2>
      <p>Add something you like and it will appear here.</p>
      <Link to="/" className="button button-dark">Continue shopping</Link>
    </div>
  )
}
