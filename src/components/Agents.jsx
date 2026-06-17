import { Phone, Mail } from "lucide-react";

function Agents() {
  const agents = [
    {
      name: "Rahul Sharma",
      role: "Luxury Villa Specialist",
      experience: "8+ Years Experience",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Neha Gupta",
      role: "Apartment Advisor",
      experience: "6+ Years Experience",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Aman Khan",
      role: "Commercial Property Expert",
      experience: "7+ Years Experience",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="agents-section">
      <div className="section-heading">
        <span>Our Agents</span>
        <h2>Meet Property Experts</h2>
        <p>Connect with experienced real estate advisors.</p>
      </div>

      <div className="agents-grid">
        {agents.map((agent, index) => (
          <div className="agent-card" key={index}>
            <img src={agent.image} alt={agent.name} />

            <div className="agent-card-content">
              <h3>{agent.name}</h3>
              <p>{agent.role}</p>
              <span>{agent.experience}</span>

              <div className="agent-actions">
                <button>
                  <Phone size={17} />
                  Call
                </button>

                <button>
                  <Mail size={17} />
                  Email
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Agents;