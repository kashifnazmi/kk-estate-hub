import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin({ setIsAdminLoggedIn }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email === "admin@kkestatehub.com" &&
      password === "admin123"
    ) {
      localStorage.setItem("adminLoggedIn", "true");

      setIsAdminLoggedIn(true);

      navigate("/admin");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-login-box">
        <h1>Admin Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">
            Login
          </button>
        </form>

        <div className="admin-credentials">
          <p>
            Email:
            admin@kkestatehub.com
          </p>

          <p>
            Password:
            admin123
          </p>
        </div>
      </div>
    </section>
  );
}

export default AdminLogin;