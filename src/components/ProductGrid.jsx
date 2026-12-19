import ProductCard from './ProductCard'
import { EmptySearchState } from './FeedbackState'

export default function ProductGrid({ products }) {
  if (!products.length) {
    return <EmptySearchState />
  }

  return (
    <div className="product-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  )
}
