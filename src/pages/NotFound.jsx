import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found-page">
      <div className="not-found-box">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>
          The page you are looking for does not exist or has been moved.
        </p>

        <Link to="/" className="hero-btn">
          Back To Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;