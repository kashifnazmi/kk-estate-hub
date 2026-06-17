function Testimonials() {
  const reviews = [
    {
      name: "Rahul Verma",
      role: "Home Buyer",
      text: "KK Estate Hub helped me find a perfect villa in Lucknow. The experience was smooth and professional.",
    },
    {
      name: "Priya Singh",
      role: "Investor",
      text: "The platform made property comparison and booking very easy. I really liked the clean interface.",
    },
    {
      name: "Amit Kumar",
      role: "Business Owner",
      text: "I found a commercial space through KK Estate Hub. The location details and agent support were excellent.",
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="section-heading">
        <span>Testimonials</span>
        <h2>What Our Clients Say</h2>
        <p>Trusted by buyers, investors and business owners.</p>
      </div>

      <div className="testimonial-grid">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <p>“{review.text}”</p>
            <h3>{review.name}</h3>
            <span>{review.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;