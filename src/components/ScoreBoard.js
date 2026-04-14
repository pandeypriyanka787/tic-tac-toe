function ScoreBoard({ scores }) {
    return (
      <div style={styles.container}>
        <div style={styles.boxBlue}>
          Player X
          <h2>{scores.X}</h2>
        </div>
  
        <div style={styles.box}>
          Draws
          <h2>{scores.draw}</h2>
        </div>
  
        <div style={styles.boxRed}>
          Player O
          <h2>{scores.O}</h2>
        </div>
      </div>
    );
  }
  
  const styles = {
    container: {
      display: "flex",
      justifyContent: "space-around",
      padding: "15px",
    },
    box: {
      padding: "10px",
      borderRadius: "10px",
      background: "#ddd",
    },
    boxBlue: {
      padding: "10px",
      borderRadius: "10px",
      background: "#dbeafe",
    },
    boxRed: {
      padding: "10px",
      borderRadius: "10px",
      background: "#fee2e2",
    },
  };
  
  export default ScoreBoard;