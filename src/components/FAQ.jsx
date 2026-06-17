import { useState } from "react";
import { ChevronDown } from "lucide-react";

function FAQ() {
  const faqs = [
    {
      question: "How can I book a property visit?",
      answer:
        "You can open the Booking page, fill your details, select date and time, and submit the visit request.",
    },
    {
      question: "Are all properties verified?",
      answer:
        "Yes, KK Estate Hub lists verified properties with proper details, location and agent information.",
    },
    {
      question: "Can I calculate home loan EMI?",
      answer:
        "Yes, the website includes a Home Loan EMI Calculator where you can calculate monthly EMI, total interest and total payment.",
    },
    {
      question: "Can I save properties for later?",
      answer:
        "Yes, you can add properties to your Wishlist and remove them anytime.",
    },
    {
      question: "Does KK Estate Hub provide commercial properties?",
      answer:
        "Yes, we provide villas, apartments and commercial property listings.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="section-heading">
        <span>FAQ</span>
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about KK Estate Hub.</p>
      </div>

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div
            className={activeIndex === index ? "faq-item active-faq" : "faq-item"}
            key={index}
          >
            <button className="faq-question" onClick={() => toggleFAQ(index)}>
              <span>{faq.question}</span>
              <ChevronDown size={22} />
            </button>

            {activeIndex === index && (
              <p className="faq-answer">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;