import React, { useState } from 'react';

function Exponential({ setResult, setOperation }) {
  const [base, setBase] = useState('');
  const [exponent, setExponent] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (base === '' || exponent === '' || isNaN(base) || isNaN(exponent)) return;
    const res = await fetch(`http://127.0.0.1:8000/api/v1/power?base=${base}&exponent=${exponent}`);

    const data = await res.json();
    setResult(data.result);
    setOperation(`Exponential(${base}^${exponent})`);
  };
  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <label>Exponential (base<sup>exponent</sup>): </label>
      <input type="number" value={base} onChange={e => setBase(e.target.value)} placeholder="Base" />
      <input type="number" value={exponent} onChange={e => setExponent(e.target.value)} placeholder="Exponent" />
      <button type="submit">Calculate</button>
    </form>
  );
}

export default Exponential;
