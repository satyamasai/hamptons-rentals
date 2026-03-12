const REVIEWS = [
  {
    name: "Lena W.",
    rating: 5,
    text: "Every detail felt curated. The host was attentive and the property exceeded expectations.",
  },
  {
    name: "Marcus R.",
    rating: 5,
    text: "Impeccable design and an unbeatable view. We are already planning our return.",
  },
  {
    name: "Priya K.",
    rating: 4,
    text: "Incredible location and amenities. The booking process was seamless.",
  },
];

export default function ReviewSection() {
  return (
    <section className="reviews">
      <h3>Guest Reviews</h3>
      <div className="review-grid">
        {REVIEWS.map((review) => (
          <article key={review.name}>
            <div className="review-header">
              <strong>{review.name}</strong>
              <span>{"?".repeat(review.rating)}</span>
            </div>
            <p>{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
