import toast from "react-hot-toast";

function Contact() {
  const officeMapUrl =
    "https://www.google.com/maps?q=Gomti%20Nagar%20Lucknow&output=embed";

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Inquiry sent successfully!");
  };

  return (
    <section className="contact-page">
      <div className="page-heading">
        <span>Contact Us</span>
        <h1>Talk To Our Property Experts</h1>
        <p>Fill the form and our agent will contact you soon.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>KK Estate Hub</h2>
          <p>📍 Gomti Nagar, Lucknow, Uttar Pradesh, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ kkestatehub@gmail.com</p>
          <p>⏰ Mon - Sat: 10:00 AM - 7:00 PM</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="tel" placeholder="Phone Number" required />

          <select required>
            <option value="">Property Type</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Commercial</option>
          </select>

          <textarea placeholder="Your Message" rows="5"></textarea>

          <button type="submit">Send Inquiry</button>
        </form>
      </div>

      <div className="map-section">
        <div className="section-heading">
          <span>Office Location</span>
          <h2>Visit Our Office</h2>
          <p>KK Estate Hub office location in Lucknow.</p>
        </div>

        <div className="map-box">
          <iframe
            title="KK Estate Hub Office"
            src={officeMapUrl}
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Contact;