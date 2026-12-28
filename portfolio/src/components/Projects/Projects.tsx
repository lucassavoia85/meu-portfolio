import { projects } from "../../data/projects";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <section id="projetos" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Projetos</h2>
        <p className={styles.subtitle}>
          Alguns dos projetos que desenvolvi e documentei no GitHub
        </p>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.id} className={styles.card}>
              <img
                src={project.image}
                alt={`Captura de tela do projeto ${project.title}`}
                className={styles.thumb}
              />
              <div className={styles.body}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <ul
                  className={styles.stack}
                  aria-label="Tecnologias utilizadas"
                >
                  {project.stack.map((tech) => (
                    <li key={tech} className={styles.badge}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className={styles.links}>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.link}
                  >
                    Ver repositório
                  </a>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.linkSecondary}
                    >
                      Ver demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
