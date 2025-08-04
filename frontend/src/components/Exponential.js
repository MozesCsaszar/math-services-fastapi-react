import React, { useState } from "react";
import "./Exponential.css";
import { fetchWithErrorHandling } from "../api/fetchWithErrorHandling";

function Exponential({ setResult, setOperation, ws }) {
  const [base, setBase] = useState("");
  const [exponent, setExponent] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();

    // validate input: base and exponent must be non-empty, numeric, and within limits
    if (
      base === "" ||
      exponent === "" ||
      isNaN(base) ||
      isNaN(exponent) ||
      Math.abs(Math.log10(Math.abs(Number(base)))) *
        Math.abs(Number(exponent)) >
        4000
    )
      return;
    const data = await fetchWithErrorHandling(
      `http://127.0.0.1:8000/api/v1/power?base=${base}&exponent=${exponent}`
    );

    await ws.send("update");
    setResult(data.result);
    setOperation(`Exponential(${base}^${exponent})`);
  };
  return (
    <form onSubmit={handleSubmit}>
      <label>
        Exponential (base<sup>exponent</sup>):{" "}
      </label>
      <div className="exponential-div">
        <div className="exponential-inputs">
          <input
            type="number"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            placeholder="Base"
          />
          <input
            type="number"
            value={exponent}
            onChange={(e) => setExponent(e.target.value)}
            placeholder="Exponent"
          />
        </div>

        <button type="submit">Calculate</button>
      </div>
    </form>
  );
}

export default Exponential;
