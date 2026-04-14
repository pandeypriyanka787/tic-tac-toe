import React from "react";

function History({ history, jumpTo }) {
  return (
    <div>
      <h3>Game History</h3>
      {history.map((step, move) => (
        <button key={move} onClick={() => jumpTo(move)}>
          Go to move #{move}
        </button>
      ))}
    </div>
  );
}

export default History;