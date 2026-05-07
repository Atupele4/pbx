export default function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Asterisk Project</h1>
        <p>React frontend connected to Asterisk + PostgreSQL via Docker Compose.</p>
      </header>

      <section className="card">
        <h2>Services</h2>
        <ul>
          <li>PostgreSQL database: <strong>postgres</strong></li>
          <li>Asterisk service: <strong>andrius/asterisk:stable</strong></li>
          <li>React frontend: <strong>Vite + React</strong></li>
        </ul>
      </section>

      <section className="card">
        <h2>Connection</h2>
        <p>Open the frontend at <strong>http://localhost:3000</strong>.</p>
      </section>
    </div>
  );
}
