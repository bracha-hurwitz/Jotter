import "./AuthLayout.css";

export default function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <main className="auth">
      <section className="auth-brand">
        <h1 className="brand-mark">
          <span>Jotter</span>
        </h1>
        <ul className="brand-notes">
          <li>Todos you can tick off.</li>
          <li>Posts your friends can answer.</li>
          <li>Albums that open one page at a time.</li>
        </ul>
      </section>
      <section className="auth-panel">
        <h2>{title}</h2>
        <p className="muted">{subtitle}</p>
        {children}
        <p className="auth-footer">{footer}</p>
      </section>
    </main>
  );
}
