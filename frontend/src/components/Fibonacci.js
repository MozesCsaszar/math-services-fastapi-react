import React, { useState } from 'react';

function Fibonacci({ setResult, setOperation }) {
  const [input, setInput] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (input === '' || isNaN(input)) return;
    const res = await fetch(`http://127.0.0.1:8000/api/v1/fibonacci?n=${input}`);
    const data = await res.json();
    setResult(data.result);
    setOperation(`Fibonacci(${input})`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <label>Fibonacci (n): </label>
      <input type="number" value={input} onChange={e => setInput(e.target.value)} />
      <button type="submit">Calculate</button>
    </form>
  );
}

export default Fibonacci;
