import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import "./HomeLayout.css";

export default function HomeLayout() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const base = `/users/${user.username}`;

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
    showToast("You're logged out. See you soon.");
  }

  const links = [
    { to: `${base}/info`, text: "Info" },
    { to: `${base}/todos`, text: "Todos" },
    { to: `${base}/posts`, text: "Posts" },
    { to: `${base}/albums`, text: "Albums" },
  ];

  return (
    <div className="shell">
      <header className="topbar">
        <Link to={base} className="wordmark">
          Jotter
        </Link>
        <p className="topbar-user">{user.name}</p>
        <nav className="topbar-nav">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
              {link.text}
            </NavLink>
          ))}
          <button type="button" className="nav-link nav-logout" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>
      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}
