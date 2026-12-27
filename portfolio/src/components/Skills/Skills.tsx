import styles from "./Skills.module.css";

interface SkillGroup {
  category: string;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Front-End",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Nextjs"],
  },
  {
    category: "Testes & Qualidades",
    items: ["Jest", "React Testing Library", "Lighthouse"],
  },
  {
    category: "Ferramentas & Fluxo",
    items: ["Git", "GitHub", "GitHub Actions", "Vite", "Vercel", "VS Code"],
  },
];

export function Skills() {
  return (
    <section id="habilidades" className={styles.skills}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Habilidades</h2>
        <p className={styles.subtitle}>
          Tecnologia e ferramentas que ultilizo no desenvolvimento dos meus
          projetos
        </p>

        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <div key={group.category} className={styles.card}>
              <h3 className={styles.category}>{group.category}</h3>
              <ul className={styles.list}>
                {group.items.map((item) => (
                  <li key={item} className={styles.item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
