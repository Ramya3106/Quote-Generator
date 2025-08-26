export default App;
import { useState } from 'react'
import './App.css'
import './App.css';

function App() {
  // Static array of quotes with emotions
  const quotes = [
    { text: "Believe you can and you're halfway there.", emotion: "motivation" },
    { text: "Happiness is not something ready made. It comes from your own actions.", emotion: "happiness" },
    { text: "The only way to do great work is to love what you do.", emotion: "motivation" },
    { text: "Sadness flies away on the wings of time.", emotion: "sadness" },
    { text: "Joy is the simplest form of gratitude.", emotion: "happiness" },
    { text: "Every day may not be good, but there is something good in every day.", emotion: "positivity" },
    { text: "Out of difficulties grow miracles.", emotion: "motivation" },
    { text: "Let your smile change the world.", emotion: "happiness" },
    { text: "Tough times never last, but tough people do.", emotion: "motivation" },
  ];

  const [emotion, setEmotion] = useState("");
  const [quote, setQuote] = useState("");

  const handleGenerate = () => {
    const filtered = quotes.filter(q => q.emotion.toLowerCase() === emotion.trim().toLowerCase());
    if (filtered.length > 0) {
      const randomIndex = Math.floor(Math.random() * filtered.length);
      setQuote(filtered[randomIndex].text);
    } else {
      setQuote("No quote found for that emotion. Try another one!");
    }
  };

  return (
    <div className="App">
      <h1>Quote Generator</h1>
      <input
        type="text"
        placeholder="Type an emotion (e.g., motivation, happiness)"
        value={emotion}
        onChange={e => setEmotion(e.target.value)}
        style={{ padding: '8px', marginRight: '8px', width: '250px' }}
      />
      <button onClick={handleGenerate} style={{ padding: '8px 16px' }}>
        Generate Quote
      </button>
      <div style={{ marginTop: '24px', fontSize: '1.2em', color: '#333' }}>
        {quote && <blockquote>"{quote}"</blockquote>}
      </div>
    </div>
  );
}
