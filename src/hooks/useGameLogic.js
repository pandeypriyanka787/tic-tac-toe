import { useState } from "react";

function useGameLogic() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setX] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 });

  const winner = calculateWinner(board);

  function handleClick(i) {
    if (board[i] || winner) return;

    const newBoard = [...board];
    newBoard[i] = xIsNext ? "X" : "O";

    setBoard(newBoard);
    setX(!xIsNext);

    const win = calculateWinner(newBoard);

    if (win) {
      setScores((prev) => ({ ...prev, [win]: prev[win] + 1 }));
    } else if (!newBoard.includes(null)) {
      setScores((prev) => ({ ...prev, draw: prev.draw + 1 }));
    }
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setX(true);
  }

  return { board, xIsNext, winner, handleClick, resetGame, scores };
}

function calculateWinner(b) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6],
  ];

  for (let [a,b1,c] of lines) {
    if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
  }
  return null;
}

export default useGameLogic;