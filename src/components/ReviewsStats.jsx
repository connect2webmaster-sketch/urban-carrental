
function ReviewsStats() {
  return (
    <section className="reviews-stats-section">

      {/* Overall Rating */}
      <div className="review-overall-rating">
        <h2>4.8<span>/5</span></h2>

        <div className="review-stars">
          ★★★★★
        </div>

        <p>Based on 2,500+ Reviews</p>
      </div>

      {/* Would Rent Again */}
      <div className="review-stat-card">
        <div className="review-stat-icon">👍</div>
        <h3>98%</h3>
        <p>Would Rent Again</p>
      </div>

      {/* Happy Customers */}
      <div className="review-stat-card">
        <div className="review-stat-icon">👥</div>
        <h3>2,500+</h3>
        <p>Happy Customers</p>
      </div>

      {/* Rental Locations */}
      <div className="review-stat-card">
        <div className="review-stat-icon">🚘</div>
        <h3>50+</h3>
        <p>Rental Locations</p>
      </div>

    </section>
  )
}

export default ReviewsStats
