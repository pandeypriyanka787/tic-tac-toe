import React, { useState } from "react";
import Board from "./Board";
import ScoreBoard from "./ScoreBoard";
import useGameLogic from "../hooks/useGameLogic";

function Game() {
  const [mode, setMode] = useState(null); // null = menu

  const {
    board,
    xIsNext,
    winner,
    handleClick,
    resetGame,
    scores,
  } = useGameLogic(mode);

  // 🟣 MENU SCREEN
  if (!mode) {
    return (
      <div style={styles.card}>
        <div style={styles.header}>
          <h1>Tic-Tac-Toe</h1>
          <p>Choose a game mode</p>
        </div>

        <div style={styles.menu}>
          <button style={styles.btnBlue} onClick={() => setMode("2P")}>
            👥 2 Players
            <span>Play locally with a friend</span>
          </button>

          <button style={styles.btnGreen} onClick={() => setMode("EASY")}>
            🤖 vs AI — Easy
            <span>Random AI moves</span>
          </button>

          <button style={styles.btnRed} onClick={() => setMode("HARD")}>
            💀 vs AI — Hard
            <span>Unbeatable AI</span>
          </button>
        </div>
      </div>
    );
  }

  // 🟢 GAME SCREEN
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h1>Tic-Tac-Toe</h1>
        <p>2 Players</p>
      </div>

      <ScoreBoard scores={scores} />

      <h2 style={{ color: "#3b82f6" }}>
        {winner ? `Winner: ${winner}` : `Player ${xIsNext ? "X" : "O"}'s turn`}
      </h2>

      <Board board={board} onClick={handleClick} />

      <div style={styles.footer}>
        <button onClick={resetGame}>Restart</button>
        <button onClick={() => setMode(null)}>← Menu</button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    maxWidth: "400px",
    margin: "30px auto",
    borderRadius: "20px",
    background: "#f3f4f6",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    overflow: "hidden",
    textAlign: "center",
  },
  header: {
    padding: "20px",
    color: "white",
    background: "linear-gradient(90deg, #3b82f6, #ec4899)",
  },
  menu: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  btnBlue: {
    padding: "15px",
    borderRadius: "15px",
    border: "2px solid #3b82f6",
    background: "#e0ecff",
    cursor: "pointer",
  },
  btnGreen: {
    padding: "15px",
    borderRadius: "15px",
    border: "2px solid #22c55e",
    background: "#e6f9ed",
    cursor: "pointer",
  },
  btnRed: {
    padding: "15px",
    borderRadius: "15px",
    border: "2px solid #ef4444",
    background: "#fde8e8",
    cursor: "pointer",
  },
  footer: {
    display: "flex",
    justifyContent: "space-around",
    padding: "15px",
  },
};

export default Game;