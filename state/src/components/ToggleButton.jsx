function ToggleButton({ shows, toggle }) {
  return (
    <button
      onClick={toggle}
      style={{
        padding: "12px 30px",
        borderRadius: "8px",
        border: "none",
        backgroundColor: shows ? "#330a9cff" : "#66fcf1",
        color: shows ? "#fff" : "#000",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "1.1rem",
        boxShadow: "0 5px 15px rgba(0,0,0,0.4)",
        transition: "all 0.3s",
        marginBottom: "20px",
      }}
      onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
    >
      {shows ? "Hide Profile" : "Show Profile"}
    </button>
  );
}

export default ToggleButton;
