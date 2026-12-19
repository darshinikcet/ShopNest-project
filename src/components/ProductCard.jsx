import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import RatingStars from './RatingStars'
import { formatCategory, formatCurrency } from '../utils/format'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  function handleAddToCart() {
    addToCart(product)
  }

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
        <div className="product-image-wrap">
          <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
        </div>
      </Link>
      <div className="product-card-body">
        <div className="product-meta-row">
          <span className="eyebrow">{formatCategory(product.category)}</span>
          <RatingStars rating={product.rating.rate} />
        </div>
        <h2 className="product-title"><Link to={`/product/${product.id}`}>{product.title}</Link></h2>
        <div className="product-card-footer">
          <span className="product-price">{formatCurrency(product.price)}</span>
          <button className="add-button" type="button" onClick={handleAddToCart} aria-label={`Add ${product.title} to cart`}>
            <span aria-hidden="true">+</span> Add
          </button>
        </div>
      </div>
    </article>
  )
}
