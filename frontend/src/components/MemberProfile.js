export default function MemberProfile({ member }) {
  if (!member) return <div>Loading profile...</div>;

  return (
    <div>
      <h2>{member.name}</h2>

      <h3>Memories</h3>
      <ul>
        {member.memories.length === 0 && <p>No memories yet.</p>}
        {member.memories.map((m, index) => (
          <li key={index}>
            <strong>{m.title}</strong>: {m.text} ({m.date})
          </li>
        ))}
      </ul>
    </div>
  );
}
