import React, { useState } from "react";
import { fetchWithErrorHandling } from "../api/fetchWithErrorHandling";

function Fibonacci({ setResult, setOperation, ws }) {
  const [input, setInput] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (input === "" || isNaN(input)) return;
    const data = await fetchWithErrorHandling(
      `http://127.0.0.1:8000/api/v1/fibonacci?n=${input}`
    );
    await ws.send("update");
    setResult(data.result);
    setOperation(`Fibonacci(${input})`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Fibonacci (n): </label>
      <div>
        <input
          type="number"
          value={input}
          min="-10000"
          max="10000"
          placeholder="N"
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Calculate</button>
      </div>
    </form>
  );
}

export default Fibonacci;
