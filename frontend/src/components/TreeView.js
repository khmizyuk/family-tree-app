export default function TreeView({ members }) {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc" }}>
      <h3>Tree View (Coming Soon)</h3>
      <p>This is a placeholder for the visual family tree.</p>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {members.map((m) => (
          <div
            key={m.id}
            style={{
              padding: "10px",
              border: "1px solid #aaa",
              borderRadius: "6px",
            }}
          >
            {m.name}
          </div>
        ))}
      </div>
    </div>
  );
}
