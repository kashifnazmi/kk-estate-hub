import { useState } from "react";

function EmiCalculator() {
  const [amount, setAmount] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const monthlyRate = rate / 12 / 100;
  const months = years * 12;

  const emi =
    monthlyRate === 0
      ? amount / months
      : (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - amount;

  return (
    <section className="emi-section">
      <div className="section-heading">
        <span>Loan Calculator</span>
        <h2>Home Loan EMI Calculator</h2>
        <p>Estimate your monthly EMI before buying your dream property.</p>
      </div>

      <div className="emi-box">
        <div className="emi-inputs">
          <label>Loan Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />

          <label>Interest Rate (%)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          />

          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
          />
        </div>

        <div className="emi-result">
          <h3>Monthly EMI</h3>
          <h2>₹{Math.round(emi).toLocaleString("en-IN")}</h2>

          <p>Total Interest</p>
          <h4>₹{Math.round(totalInterest).toLocaleString("en-IN")}</h4>

          <p>Total Payment</p>
          <h4>₹{Math.round(totalPayment).toLocaleString("en-IN")}</h4>
        </div>
      </div>
    </section>
  );
}

export default EmiCalculator;