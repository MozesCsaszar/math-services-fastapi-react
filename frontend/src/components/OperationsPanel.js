import React, { useState } from "react";
import Fibonacci from "./Fibonacci";
import Exponential from "./Exponential";
import Factorial from "./Factorial";
import { formatNumber } from "../helpers/numeric_display";
import "./OperationsPanel.css";

const OperationsPanel = ({ ws }) => {
  const [result, setResult] = useState(null);
  const [operation, setOperation] = useState("");

  return (
    <>
      <div className="operations-panel">
        <h3>
          <span>
            <strong>Result:</strong>{" "}
            {result !== null ? formatNumber(result) : "—"}
          </span>

          {operation && (
            <span style={{ marginLeft: 20, color: "#fff" }}>
              <strong>Last Operation:</strong> {operation}
            </span>
          )}
        </h3>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <Fibonacci setResult={setResult} setOperation={setOperation} ws={ws} />
        <Factorial setResult={setResult} setOperation={setOperation} ws={ws} />
        <Exponential
          setResult={setResult}
          setOperation={setOperation}
          ws={ws}
        />
      </div>
    </>
  );
};

export default OperationsPanel;
