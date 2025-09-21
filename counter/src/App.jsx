import React, { useState } from "react";

const App = () => {
  const [counter, setCounter] = useState(0);
  const [value, setValue] = useState("");


  const numericValue = Number(value) || 0;

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1 style={{ color: "#333" }}>Counter App</h1>

      <div style={{ fontSize: "24px", margin: "20px 0" }}>{counter}</div>

      <div>
        <input
          placeholder="Increment/Decrement by..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          type="number"
          style={{
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            marginBottom: "20px",
          }}
        />
      </div>

      <div>
        <button
          onClick={() => setCounter((prev) => prev + numericValue)}
          style={{
            margin: "5px",
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Increment
        </button>

        <button
          onClick={() => setCounter((prev) => prev - numericValue)}
          style={{
            margin: "5px",
            padding: "10px 20px",
            backgroundColor: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Decrement
        </button>

        <button
          onClick={() => setCounter(0)}
          style={{
            margin: "5px",
            padding: "10px 20px",
            backgroundColor: "#2196F3",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default App;
