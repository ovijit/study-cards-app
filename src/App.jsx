import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [cards, setCards] = useState([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [showAnswerId, setShowAnswerId] = useState(null);

  useEffect(() => {
    const savedCards = JSON.parse(localStorage.getItem("studyCards")) || [];
    setCards(savedCards);
  }, []);

  useEffect(() => {
    localStorage.setItem("studyCards", JSON.stringify(cards));
  }, [cards]);

  function addCard(e) {
    e.preventDefault();

    if (!question.trim() || !answer.trim()) {
      alert("Please enter both question and answer");
      return;
    }

    const newCard = {
      id: Date.now(),
      question: question,
      answer: answer,
    };

    setCards([newCard, ...cards]);
    setQuestion("");
    setAnswer("");
  }

  function deleteCard(id) {
    const updatedCards = cards.filter((card) => card.id !== id);
    setCards(updatedCards);
  }

  function toggleAnswer(id) {
    if (showAnswerId === id) {
      setShowAnswerId(null);
    } else {
      setShowAnswerId(id);
    }
  }

  return (
    <div className="app">
      <h1>Study Cards App</h1>
      <p className="subtitle">Create question-answer cards and revise daily.</p>

      <form onSubmit={addCard} className="card-form">
        <input
          type="text"
          placeholder="Enter question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <textarea
          placeholder="Enter answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <button type="submit">Add Card</button>
      </form>

      <h2>Total Cards: {cards.length}</h2>

      {cards.length === 0 ? (
        <p className="empty">No cards yet. Add your first study card.</p>
      ) : (
        <div className="cards">
          {cards.map((card) => (
            <div className="study-card" key={card.id}>
              <h3>{card.question}</h3>

              {showAnswerId === card.id && <p>{card.answer}</p>}

              <div className="buttons">
                <button onClick={() => toggleAnswer(card.id)}>
                  {showAnswerId === card.id ? "Hide Answer" : "Show Answer"}
                </button>

                <button className="delete" onClick={() => deleteCard(card.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;