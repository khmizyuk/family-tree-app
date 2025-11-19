import { Link } from "react-router-dom";

export default function ListView({ members }) {
  return (
    <ul>
      {members.map((m) => (
        <li key={m.id}>
          <Link to={`/member/${m.id}`}>{m.name}</Link>
        </li>
      ))}
    </ul>
  );
}
