import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import properties from "../data/properties";
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  Share2,
  Copy,
  MessageCircle,
  ShieldCheck,
  BadgeCheck,
  Home,
  CalendarDays,
} from "lucide-react";

function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((item) => item.id === Number(id));

  const [activeImage, setActiveImage] = useState(0);

  if (!property) {
    return (
      <section className="details-page">
        <h1>Property Not Found</h1>
        <Link to="/properties" className="hero-btn">
          Back To Properties
        </Link>
      </section>
    );
  }

  const galleryImages = [
    property.image,
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  ];

  const nextImage = () => {
    setActiveImage((activeImage + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setActiveImage(
      activeImage === 0 ? galleryImages.length - 1 : activeImage - 1
    );
  };

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    property.location
  )}&output=embed`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    toast.success("Property link copied!");
  };

  const whatsappShare = () => {
    const message = `Check this property on KK Estate Hub: ${property.title} - ${property.price} ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section className="details-page">
      <div className="premium-details-header">
        <div>
          <span
            className={`status-badge details-status ${property.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {property.status}
          </span>

          <h1>{property.title}</h1>

          <p>
            <MapPin size={18} />
            {property.location}
          </p>
        </div>

        <div className="details-header-actions">
          <button onClick={copyLink}>
            <Copy size={18} />
            Copy Link
          </button>

          <button onClick={whatsappShare}>
            <Share2 size={18} />
            Share
          </button>
        </div>
      </div>

      <div className="details-container premium-details-layout">
        <div className="gallery-box">
          <div className="main-gallery-image">
            <img src={galleryImages[activeImage]} alt={property.title} />

            <button className="gallery-btn prev-btn" onClick={prevImage}>
              ❮
            </button>

            <button className="gallery-btn next-btn" onClick={nextImage}>
              ❯
            </button>
          </div>

          <div className="thumbnail-row">
            {galleryImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt="Property"
                className={activeImage === index ? "thumb active-thumb" : "thumb"}
                onClick={() => setActiveImage(index)}
              />
            ))}
          </div>
        </div>

        <aside className="premium-agent-card">
          <div className="price-box">
            <span>Property Price</span>
            <h2>{property.price}</h2>
          </div>

          <div className="premium-overview-grid">
            <div>
              <BedDouble size={22} />
              <strong>{property.beds}</strong>
              <span>Bedrooms</span>
            </div>

            <div>
              <Bath size={22} />
              <strong>{property.baths}</strong>
              <span>Bathrooms</span>
            </div>

            <div>
              <Ruler size={22} />
              <strong>{property.area}</strong>
              <span>Area</span>
            </div>

            <div>
              <Home size={22} />
              <strong>{property.type}</strong>
              <span>Type</span>
            </div>
          </div>

          <div className="agent-mini-profile">
            <h3>Rahul Sharma</h3>
            <p>Senior Real Estate Advisor</p>
            <span>📞 +91 98765 43210</span>
            <span>✉️ agent@kkestatehub.com</span>
          </div>

          <div className="premium-details-actions">
            <Link to="/booking">
              <CalendarDays size={18} />
              Book Visit
            </Link>

            <Link to="/contact">
              <MessageCircle size={18} />
              Contact Agent
            </Link>
          </div>
        </aside>
      </div>

      <div className="premium-description-box">
        <h2>Property Overview</h2>

        <p>
          This premium property offers modern architecture, spacious rooms,
          luxury interiors, excellent ventilation and great connectivity to
          schools, hospitals, shopping malls and major city hubs. It is ideal for
          families, investors and buyers looking for long-term value.
        </p>

        <div className="trust-badges">
          <span>
            <ShieldCheck size={18} />
            Verified Property
          </span>

          <span>
            <BadgeCheck size={18} />
            Legal Check Done
          </span>

          <span>
            <ShieldCheck size={18} />
            Loan Assistance
          </span>
        </div>
      </div>

      <div className="details-extra">
        <div className="amenities-box">
          <h2>Amenities</h2>

          <div className="amenities-grid">
            <span>✅ Parking</span>
            <span>✅ Security</span>
            <span>✅ Power Backup</span>
            <span>✅ Garden Area</span>
            <span>✅ Modular Kitchen</span>
            <span>✅ Lift Facility</span>
          </div>
        </div>

        <div className="agent-box">
          <h2>Quick Inquiry</h2>
          <p>Interested in this property?</p>
          <Link to="/booking" className="hero-btn">
            Schedule Visit
          </Link>
        </div>
      </div>

      <div className="map-section">
        <div className="section-heading">
          <span>Location</span>
          <h2>Property Location</h2>
          <p>Explore the property location on Google Maps.</p>
        </div>

        <div className="map-box">
          <iframe
            title="Property Location"
            src={mapUrl}
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default PropertyDetails;