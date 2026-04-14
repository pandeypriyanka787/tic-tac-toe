import Cell from "./Cell";

function Board({ board, onClick }) {
  return (
    <div style={styles.board}>
      {board.map((val, i) => (
        <Cell key={i} value={val} onClick={() => onClick(i)} />
      ))}
    </div>
  );
}

const styles = {
  board: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 90px)",
    gap: "15px",
    justifyContent: "center",
    padding: "20px",
  },
};

export default Board;