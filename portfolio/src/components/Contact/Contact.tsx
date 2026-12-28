import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contato" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Contato</h2>
        <p className={styles.subtitle}>
          Estou aberto a oportunidades como Desenvolvedor Front-End Júnior,
          estágios e trocas sobre projetos.
        </p>

        <div className={styles.link}>
          <a
            href="https://github.com/lucassavoia85"
            target="_blank"
            rel="noreferrer"
            className={styles.card}
          >
            <span className={styles.label}>GitHub</span>
            <strong className={styles.value}>@lucassavoia85</strong>
          </a>
          <a
            href="https://www.linkedin.com/in/lucas-matheus-savoia-alves-a92a453aa/"
            target="_blank"
            rel="noreferrer"
            className={styles.card}
          >
            <span className={styles.label}>Linkedin</span>
            <strong className={styles.value}>@lucassavoia85</strong>
          </a>
          <a
            href="mailto:lucas.savoia85@gmail.com"
            target="_blank"
            rel="noreferrer"
            className={styles.card}
          >
            <span className={styles.label}>E-mail</span>
            <strong className={styles.value}>lucas.savoia85@gmail.com</strong>
          </a>
        </div>
      </div>

      <footer>
        <p>
          © {new Date().getFullYear()} Lucas Matheus Savoia Alves — Desenvolvido
          com React, TypeScript e Vite.
        </p>
      </footer>
    </section>
  );
}
