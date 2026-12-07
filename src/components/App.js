
import React, { useState } from "react";

const levels = {
  easy: 4,
  normal: 8,
  hard: 16
};

// Shuffle array randomly
function shuffle(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i]
    ];
  }

  return shuffled;
}

function App() {
  const [level, setLevel] = useState("");
  const [cells, setCells] = useState([]);
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);

  // Start game
  const startGame = (difficulty) => {
    const pairs = levels[difficulty];

    const numbers = [];

    for (let i = 1; i <= pairs; i++) {
      numbers.push(i, i);
    }

    const shuffled = shuffle(numbers);

    setLevel(difficulty);
    setCells(shuffled);
    setSelected([]);
    setMatched([]);
    setAttempts(0);
    setLocked(false);
  };

  // Handle tile click
  const handleClick = (index) => {
    if (
      locked ||
      selected.includes(index) ||
      matched.includes(index)
    ) {
      return;
    }

    const newSelected = [...selected, index];

    setSelected(newSelected);

    // Check after selecting two tiles
    if (newSelected.length === 2) {
      setAttempts(prev => prev + 1);

      const [first, second] = newSelected;

      if (cells[first] === cells[second]) {
        setMatched(prev => [...prev, first, second]);
        setSelected([]);
      } else {
        setLocked(true);

        setTimeout(() => {
          setSelected([]);
          setLocked(false);
        }, 1000);
      }
    }
  };

  const isCompleted =
    cells.length > 0 && matched.length === cells.length;

  return (
    <div className="App">

      <h1>Memory Matching Game</h1>

      {/* Difficulty Selection */}
      <div className="levels_container">
        <h2>Select Difficulty</h2>

        <button
          id="easy"
          onClick={() => startGame("easy")}
        >
          Easy
        </button>

        <button
          id="normal"
          onClick={() => startGame("normal")}
        >
          Normal
        </button>

        <button
          id="hard"
          onClick={() => startGame("hard")}
        >
          Hard
        </button>
      </div>

      {/* Game Information */}
      {level && (
        <div className="game-info">
          <h2>
            {level.charAt(0).toUpperCase() + level.slice(1)} Mode
          </h2>

          <h3>Attempts: {attempts}</h3>

          <h3>
            Matched Pairs: {matched.length / 2} / {levels[level]}
          </h3>

          <button onClick={() => startGame(level)}>
            Restart Game
          </button>
        </div>
      )}

      {/* Game Grid */}
      {level && (
        <div className={`cells_container ${level}`}>
          {cells.map((number, index) => {
            const isVisible =
              selected.includes(index) ||
              matched.includes(index);

            return (
              <button
                className={`cell ${
                  isVisible ? "revealed" : ""
                } ${
                  matched.includes(index) ? "matched" : ""
                }`}
                key={index}
                onClick={() => handleClick(index)}
              >
                {isVisible ? number : "?"}
              </button>
            );
          })}
        </div>
      )}

      {/* Completion Message */}
      {isCompleted && (
        <div className="success">
          <h2>Congratulations!</h2>
          <p>You matched all pairs!</p>
          <p>Total Attempts: {attempts}</p>

          <button onClick={() => startGame(level)}>
            Play Again
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
