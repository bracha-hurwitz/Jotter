import { Link } from "react-router-dom";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <h1>This page isn't in the notebook</h1>
      <p className="muted">The address may be mistyped, or the page was removed.</p>
      <Link className="btn btn-primary" to="/">
        Back to start
      </Link>
    </main>
  );
}
