export default function FilterBar({ search, category, sort, categories, onSearchChange, onCategoryChange, onSortChange, resultCount }) {
  return (
    <section className="filter-bar" aria-label="Product filters">
      <div className="search-field">
        <label htmlFor="product-search">Search products</label>
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          id="product-search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by title"
        />
      </div>
      <div className="select-field">
        <label htmlFor="category-filter">Category</label>
        <select id="category-filter" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">All categories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div className="select-field">
        <label htmlFor="sort-filter">Sort by</label>
        <select id="sort-filter" value={sort} onChange={(event) => onSortChange(event.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>
      <p className="result-count">{resultCount} {resultCount === 1 ? 'item' : 'items'}</p>
    </section>
  )
}
