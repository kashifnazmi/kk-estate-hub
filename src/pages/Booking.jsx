function Booking() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Visit scheduled successfully!");
  };

  return (
    <section className="contact-page">
      <div className="page-heading">
        <span>Book Visit</span>
        <h1>Schedule Property Visit</h1>
        <p>Book a visit with our real estate advisor.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>KK Estate Hub</h2>
          <p>📍 Lucknow, Uttar Pradesh</p>
          <p>📞 +91 98765 43210</p>
          <p>⏰ Mon - Sat: 10:00 AM - 7:00 PM</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" required />

          <select required>
            <option value="">Select Property Type</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Commercial</option>
          </select>

          <input type="date" required />
          <input type="time" required />

          <textarea rows="5" placeholder="Message"></textarea>

          <button type="submit">Schedule Visit</button>
        </form>
      </div>
    </section>
  );
}

export default Booking;