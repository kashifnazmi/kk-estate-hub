import toast from "react-hot-toast";

function Newsletter() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Subscribed successfully!");
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-box">
        <span>Newsletter</span>
        <h2>Get Latest Property Updates</h2>
        <p>
          Subscribe to receive latest listings, offers and investment insights.
        </p>

        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Enter your email address" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;