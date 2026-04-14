function Cell({ value, onClick }) {
    return (
      <div style={styles.cell} onClick={onClick}>
        {value}
      </div>
    );
  }
  
  const styles = {
    cell: {
      width: "90px",
      height: "90px",
      borderRadius: "15px",
      background: "#e5e7eb",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "28px",
      fontWeight: "bold",
      cursor: "pointer",
      boxShadow: "inset 0 2px 5px rgba(0,0,0,0.1)",
    },
  };
  
  export default Cell;