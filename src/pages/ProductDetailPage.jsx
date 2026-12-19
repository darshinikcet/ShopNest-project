import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../api/products'
import { ErrorState, LoadingState } from '../components/FeedbackState'
import RatingStars from '../components/RatingStars'
import { useCart } from '../context/CartContext'
import { formatCategory, formatCurrency } from '../utils/format'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProduct() {
      setStatus('loading')
      setErrorMessage('')

      try {
        const productData = await getProduct(id, controller.signal)
        setProduct(productData)
        setStatus('ready')
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErrorMessage(error.message)
          setStatus('error')
        }
      }
    }

    loadProduct()
    return () => controller.abort()
  }, [id])

  if (status === 'loading') {
    return <div className="page-width detail-page"><LoadingState label="Opening the product" /></div>
  }

  if (status === 'error' || !product) {
    return <div className="page-width detail-page"><ErrorState message={errorMessage || 'That product could not be found.'} /></div>
  }

  return (
    <div className="page-width detail-page">
      <Link to="/" className="back-link"><span aria-hidden="true">←</span> Back to collection</Link>
      <div className="detail-layout">
        <div className="detail-image-wrap">
          <img src={product.image} alt={product.title} className="detail-image" />
        </div>
        <div className="detail-copy">
          <p className="eyebrow accent-eyebrow">{formatCategory(product.category)}</p>
          <h1>{product.title}</h1>
          <div className="detail-rating"><RatingStars rating={product.rating.rate} reviewCount={product.rating.count} /></div>
          <p className="detail-price">{formatCurrency(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <button className="button button-dark detail-add-button" type="button" onClick={() => addToCart(product)}>
            Add to cart <span aria-hidden="true">→</span>
          </button>
          <div className="detail-note">
            <span className="detail-note-mark" aria-hidden="true">+</span>
            <p>Added to the cart, it stays there through your next visit.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
