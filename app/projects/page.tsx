import Link from "next/link";

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with React and Node.js",
    technologies: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application",
    technologies: ["Next.js", "TypeScript", "Firebase"],
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Real-time weather information dashboard",
    technologies: ["React", "API Integration", "Chart.js"],
  },
];

export default function Projects() {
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
          <h1>My Projects</h1>
          <div className="project-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div style={{ marginTop: "1rem" }}>
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        background: "#667eea",
                        color: "white",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "0.8rem",
                        marginRight: "0.5rem",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
