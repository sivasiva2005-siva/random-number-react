// src/App.jsx
import React, { useState } from "react";
import "./App.css";

function App() {
  // State to store the random number
  const [randomNumber, setRandomNumber] = useState(null); // null means no number yet

  // Function to generate random number between min and max (inclusive)
  const generateRandomNumber = () => {
    const min = 1;
    const max = 100;
    const newNumber = Math.floor(Math.random() * (max - min + 1)) + min; // [web:1][web:2]
    setRandomNumber(newNumber);
  };

  return (
    <div className="app">
      <h1>Random Number Generator</h1>

      {/* Conditional rendering */}
      {randomNumber === null ? (
        <p className="message">No number generated yet</p>
      ) : (
        <p className="number">Generated Number: {randomNumber}</p>
      )}

      <button className="btn" onClick={generateRandomNumber}>
        Generate Random Number
      </button>
    </div>
  );
}

export default App;
