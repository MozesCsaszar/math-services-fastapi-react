import { useState } from "react";
import { fetchWithErrorHandling } from "../api/fetchWithErrorHandling";

function Factorial({ setResult, setOperation, ws }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const n = Number(input);
    if (input === "") {
      return;
    }
    if (!Number.isInteger(n) || n < 0) {
      setError("Please enter a positive integer");
      setResult(null);
      setOperation("");
      return;
    }
    setError("");
    const data = await fetchWithErrorHandling(
      `http://127.0.0.1:8000/api/v1/factorial?n=${input}`
    );

    await ws.send("update");
    setResult(data.result);
    setOperation(`Factorial(${n}!)`);
  };
  return (
    <form onSubmit={handleSubmit}>
      <label>Factorial (n!): </label>
      <div>
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          min="0"
          max="1000"
          step="1"
          placeholder="N"
        />
        <button type="submit">Calculate</button>
      </div>
    </form>
  );
}

export default Factorial;
