import styles from "./About.module.css";

export function About() {
  return (
    <section id="sobre" className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Sobre mim</h2>

        <div className={styles.grid}>
          <div className={styles.text}>
            <p>
              Sou desenvolvedor front-end em formação pela EBAC, com foco em
              construir interfaces organizadas, responsivas e fáceis de manter
              usando React, TypeScript e JavaScript.
            </p>
            <p>
              Gosto de aprender na prática, escrevendo o código passo a passo e
              testando cada parte até entender bem como tudo funciona.
            </p>
          </div>

          <aside className={styles.highlights} aria-label="Destaques">
            <div className={styles.card}>
              <span className={styles.label}>Localização</span>
              <strong className={styles.value}>Curtiba - PR</strong>
            </div>

            <div className={styles.card}>
              <span className={styles.label}>Base técnica</span>
              <strong className={styles.value}>
                React, Typescript, Next.js &amp; CSS Modules
              </strong>
            </div>

            <div className={styles.card}>
              <span className={styles.label}>Qualidade</span>
              <strong className={styles.value}>
                Jest, RTL, GitHub Actions &amp; Lighthouse
              </strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
