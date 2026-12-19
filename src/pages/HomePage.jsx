import { useEffect, useMemo, useState } from 'react'
import { getCategories, getProducts } from '../api/products'
import FilterBar from '../components/FilterBar'
import { ErrorState, LoadingState } from '../components/FeedbackState'
import ProductGrid from '../components/ProductGrid'

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadStoreData() {
      setStatus('loading')
      setErrorMessage('')

      try {
        const [productData, categoryData] = await Promise.all([
          getProducts(controller.signal),
          getCategories(controller.signal),
        ])
        setProducts(productData)
        setCategories(categoryData)
        setStatus('ready')
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErrorMessage(error.message)
          setStatus('error')
        }
      }
    }

    loadStoreData()
    return () => controller.abort()
  }, [retryKey])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    const matchingProducts = products.filter((product) => {
      const matchesSearch = !normalizedSearch || product.title.toLowerCase().includes(normalizedSearch)
      const matchesCategory = category === 'all' || product.category === category
      return matchesSearch && matchesCategory
    })

    if (sort === 'price-asc') {
      return [...matchingProducts].sort((first, second) => first.price - second.price)
    }

    if (sort === 'price-desc') {
      return [...matchingProducts].sort((first, second) => second.price - first.price)
    }

    return matchingProducts
  }, [category, products, search, sort])

  return (
    <>
      <section className="hero-section page-width">
        <div className="hero-copy">
          <p className="eyebrow accent-eyebrow">The considered collection / 2026</p>
          <h1>Find something<br /><em>worth keeping.</em></h1>
          <p className="hero-description">A small edit of useful things, well made and ready for everyday life.</p>
          <a href="#collection" className="text-link">Explore the collection <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-note" aria-label="ShopNest note">
          <span className="hero-note-line" aria-hidden="true" />
          <p>Thoughtful finds<br />for ordinary days.</p>
        </div>
      </section>

      <section className="collection-section page-width" id="collection">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Shop the edit</p>
            <h2>Made to be used.</h2>
          </div>
          {status === 'ready' ? <p className="section-intro">{products.length} pieces selected for this collection.</p> : null}
        </div>
        {status === 'loading' ? <LoadingState label="Gathering the collection" /> : null}
        {status === 'error' ? <ErrorState message={errorMessage} onRetry={() => setRetryKey((value) => value + 1)} /> : null}
        {status === 'ready' ? (
          <>
            <FilterBar
              search={search}
              category={category}
              sort={sort}
              categories={categories}
              onSearchChange={setSearch}
              onCategoryChange={setCategory}
              onSortChange={setSort}
              resultCount={filteredProducts.length}
            />
            <ProductGrid products={filteredProducts} />
          </>
        ) : null}
      </section>
    </>
  )
}
