export default function RatingStars({ rating, reviewCount }) {
  const roundedRating = Math.round(rating)
  const stars = Array.from({ length: 5 }, (_, index) => index < roundedRating)

  return (
    <span className="rating" aria-label={`${rating.toFixed(1)} out of 5 stars${reviewCount ? ` from ${reviewCount} reviews` : ''}`}>
      <span className="stars" aria-hidden="true">
        {stars.map((isFilled, index) => (
          <span key={index} className={isFilled ? 'star filled' : 'star'}>★</span>
        ))}
      </span>
      <span className="rating-number">{rating.toFixed(1)}</span>
      {reviewCount ? <span className="review-count">({reviewCount})</span> : null}
    </span>
  )
}
