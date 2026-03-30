import { Link } from "react-router-dom";

export default function Forbidden() {
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Forbidden</h2>
      <p>You don’t have access to that page.</p>
      <Link to="/">Go home</Link>
    </div>
  );
}

