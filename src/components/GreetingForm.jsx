import React, { useState } from "react";

function GreetingForm() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter at least 2 characters.");
      return;
    }

    setGreeting(`Hello, ${name.trim()}! Welcome to React.`);
    setName("");
  };

  return (
    <div className="form">
      <form onSubmit={handleSubmit}>
        <label>
          Enter your name:{" "}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <button type="submit">Greet</button>
      </form>

      {error && <p className="error">{error}</p>}
      {greeting && <p className="success">{greeting}</p>}
    </div>
  );
}

export default GreetingForm;
