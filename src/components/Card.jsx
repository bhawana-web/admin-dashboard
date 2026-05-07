export default function Card({ title, value }) {
  return (
    <div style={{
      flex: 1,
      background: "white",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      transition: "0.3s",
      cursor: "pointer"
    }}
    onMouseOver={e => e.currentTarget.style.transform = "scale(1.03)"}
    onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
    >
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}