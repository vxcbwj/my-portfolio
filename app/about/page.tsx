import Link from "next/link";

export default function About() {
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

      <section className="section">
        <div className="container">
          <h1>About Me</h1>
          <p style={{ marginTop: "1rem", fontSize: "1.1rem" }}>
            I&apos;m a passionate full-stack developer with 3 years of
            experience building web applications. I love creating intuitive user
            experiences and solving complex problems with clean, efficient code.
          </p>
        </div>
      </section>
    </>
  );
}
