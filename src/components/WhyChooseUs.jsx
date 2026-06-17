import {
  ShieldCheck,
  BadgeDollarSign,
  Headphones,
  Building2,
} from "lucide-react";

function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="section-heading">
        <span>Why Choose Us</span>
        <h2>Trusted Real Estate Partner</h2>
      </div>

      <div className="why-grid">
        <div className="why-card">
          <ShieldCheck size={40} />
          <h3>Verified Properties</h3>
          <p>All listings are verified and trusted.</p>
        </div>

        <div className="why-card">
          <BadgeDollarSign size={40} />
          <h3>Easy Financing</h3>
          <p>Affordable loan and EMI options.</p>
        </div>

        <div className="why-card">
          <Headphones size={40} />
          <h3>24/7 Support</h3>
          <p>Dedicated customer support team.</p>
        </div>

        <div className="why-card">
          <Building2 size={40} />
          <h3>Premium Locations</h3>
          <p>Properties in top cities of India.</p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;