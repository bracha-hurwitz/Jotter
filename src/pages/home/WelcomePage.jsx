import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./WelcomePage.css";

export default function WelcomePage() {
  const { user } = useAuth();
  const base = `/users/${user.username}`;
  const sections = [
    { to: `${base}/todos`, name: "Todos", hint: "What's left on your list" },
    { to: `${base}/posts`, name: "Posts", hint: "Write, read and reply" },
    { to: `${base}/albums`, name: "Albums", hint: "Photos, a page at a time" },
  ];

  return (
    <section className="welcome">
      <h1>Hello, {user.name}.</h1>
      <p className="muted">Where would you like to start?</p>
      <ul className="contents">
        {sections.map((section) => (
          <li key={section.to}>
            <Link to={section.to}>
              <span className="contents-name">{section.name}</span>
              <span className="contents-dots" />
              <span className="contents-hint">{section.hint}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
