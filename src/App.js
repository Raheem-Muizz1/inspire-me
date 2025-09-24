import React, { useState } from "react";
import "./App.css";

const quotes = [
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Your time is limited, so don’t waste it living someone else’s life.", author: "Steve Jobs" }
];

function App() {
  const [quote, setQuote] = useState(quotes[0]);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className="app">
      <div className="quote-card">
        <h1 className="title">InspireMe ✨</h1>
        <p className="quote">“{quote.text}”</p>
        <h4 className="author">— {quote.author}</h4>
        <button className="btn" onClick={getRandomQuote}>
          New Inspiration
        </button>
      </div>
    </div>
  );
}

export default App;