import { useEffect, useState } from "react";

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const duration = 2000;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <h2>
      {count}
      {suffix}
    </h2>
  );
}

function Stats() {
  return (
    <section className="stats-section">
      <div className="stat-card">
        <Counter end={500} suffix="+" />
        <p>Properties</p>
      </div>

      <div className="stat-card">
        <Counter end={120} suffix="+" />
        <p>Agents</p>
      </div>

      <div className="stat-card">
        <Counter end={15} suffix="+" />
        <p>Cities</p>
      </div>

      <div className="stat-card">
        <Counter end={2000} suffix="+" />
        <p>Happy Clients</p>
      </div>
    </section>
  );
}

export default Stats;