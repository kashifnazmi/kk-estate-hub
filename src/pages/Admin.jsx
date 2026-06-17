import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function Admin() {
  const navigate = useNavigate();

  const defaultProperties = [
    {
      id: 1,
      title: "Luxury Villa",
      location: "Lucknow",
      price: "₹1.25 Cr",
      type: "Villa",
    },
    {
      id: 2,
      title: "Modern Apartment",
      location: "Noida",
      price: "₹68 Lakh",
      type: "Apartment",
    },
  ];

  const [properties, setProperties] = useState(() => {
    const savedProperties = localStorage.getItem("adminProperties");
    return savedProperties ? JSON.parse(savedProperties) : defaultProperties;
  });

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    type: "Villa",
  });

  useEffect(() => {
    localStorage.setItem("adminProperties", JSON.stringify(properties));
  }, [properties]);

  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue in Lakhs",
        data: [35, 48, 60, 72, 95, 120],
      },
    ],
  };

  const propertyTypeData = {
    labels: ["Villa", "Apartment", "Commercial"],
    datasets: [
      {
        data: [12, 19, 8],
      },
    ],
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addProperty = (e) => {
    e.preventDefault();

    const newProperty = {
      id: Date.now(),
      ...formData,
    };

    setProperties([...properties, newProperty]);

    setFormData({
      title: "",
      location: "",
      price: "",
      type: "Villa",
    });
  };

  const deleteProperty = (id) => {
    setProperties(properties.filter((property) => property.id !== id));
  };

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin-login");
  };

  return (
    <section className="admin-page">
      <div className="admin-top-bar">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="page-heading">
        <span>Admin Dashboard</span>
        <h1>KK Estate Hub Analytics</h1>
        <p>Manage properties, agents and customer enquiries.</p>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>{properties.length}</h2>
          <p>Total Properties</p>
        </div>

        <div className="dashboard-card">
          <h2>28</h2>
          <p>Total Agents</p>
        </div>

        <div className="dashboard-card">
          <h2>342</h2>
          <p>Total Leads</p>
        </div>

        <div className="dashboard-card">
          <h2>₹8.4 Cr</h2>
          <p>Total Revenue</p>
        </div>
      </div>

      <div className="admin-charts">
        <div className="chart-box">
          <h2>Monthly Revenue</h2>
          <Bar data={revenueData} />
        </div>

        <div className="chart-box">
          <h2>Property Types</h2>
          <Doughnut data={propertyTypeData} />
        </div>
      </div>

      <div className="admin-form-box">
        <h2>Add New Property</h2>

        <form className="admin-form" onSubmit={addProperty}>
          <input
            type="text"
            name="title"
            placeholder="Property Name"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <select name="type" value={formData.type} onChange={handleChange}>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Commercial</option>
          </select>

          <button type="submit">Add Property</button>
        </form>
      </div>

      <div className="recent-enquiries">
        <h2>Manage Properties</h2>

        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Location</th>
              <th>Price</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {properties.map((property) => (
              <tr key={property.id}>
                <td>{property.title}</td>
                <td>{property.location}</td>
                <td>{property.price}</td>
                <td>{property.type}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteProperty(property.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Admin;