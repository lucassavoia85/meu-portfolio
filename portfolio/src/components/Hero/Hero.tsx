import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.content}>
        <img
          src="/avatar.jpg"
          alt="Foto de Lucas Matheus Savoia Alves"
          className={styles.avatar}
        />
        <p className={styles.greeting}>Olá, eu sou</p>
        <h1 className={styles.title}>Lucas Matheus Savoia Alves</h1>
        <h2 className={styles.subtitle}>Desevolvedor Front-End</h2>
        <p className={styles.description}>
          Desenvolvedor Front-End em formação prática pela EBAC, criando
          aplicações web responsivas com React, TypeScript e JavaScript.
        </p>

        <div className={styles.actions}>
          <a href="#projetos" className={styles.primaryBtn}>
            Ver Projetos
          </a>

          <a href="#contato" className={styles.secondaryBtn}>
            Entrar em Contato
          </a>
        </div>
      </div>
    </section>
  );
}
