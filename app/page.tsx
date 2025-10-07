import Link from "next/link";

export default function Home() {
  return (
    <>
      <nav className="nav">
        <div className="container">
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/projects">Projects</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </nav>

      <section className="hero">
        <div className="container">
          <h1>John Doe</h1>
          <p>Full Stack Developer & UI/UX Designer</p>
          <div style={{ marginTop: "2rem" }}>
            <Link
              href="/projects"
              style={{
                background: "white",
                color: "#333",
                padding: "12px 30px",
                borderRadius: "25px",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              View My Work
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Featured Skills</h2>
          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            <div>React</div>
            <div>Next.js</div>
            <div>TypeScript</div>
            <div>Node.js</div>
            <div>Python</div>
          </div>
        </div>
      </section>
    </>
  );
}
