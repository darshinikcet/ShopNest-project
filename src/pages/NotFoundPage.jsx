import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="page-width not-found-page">
      <p className="eyebrow accent-eyebrow">Page not found / 404</p>
      <h1>That page wandered<br /><em>off the shelf.</em></h1>
      <p>Let’s take you back to the collection.</p>
      <Link to="/" className="button button-dark">Back to shopping</Link>
    </div>
  )
}
