export interface Project {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  image?: string;
  repoUrl: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: "compendio-dnd",
    title: "Compêndio Interativo de D&D",
    summary:
      "Guia de referência rápida para raças e classes de D&D 5e com busca dinamica e otimizção de performance via lighthouse.",
    stack: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/lucassavoia85/compendio-dnd.git",
    demoUrl:"https://lucassavoia85.github.io/compendio-dnd/"
  },
    {
    id: "lista-de-tarefas",
    title: "Lista de Tarefas",
    summary:
      "Aplicação de lista de tarefas desenvolvida com Next.js 15, React e TypeScript, com testes automatizados (Jest e React Testing Library), pipeline de CI/CD via GitHub Actions e deploy na Vercel.",
    stack: ["Next.js", "React", "TypeScript", "Jest", "React Testing Library"],
    repoUrl: "https://github.com/lucassavoia85/lista-de-tarefas.git",
    demoUrl:"https://lista-de-tarefas-rho-rosy.vercel.app"
  },

  {
    id: "Todo-react-avancado",
    title: "To-do List em React",
    summary:
      "Aplicação de lista de tarefas desenvolvida com Next.js 15, React e TypeScript, com testes automatizados (Jest e React Testing Library), pipeline de CI/CD via GitHub Actions e deploy na Vercel.",
    stack: [ "React", "JavaScript", "CSS"],
    repoUrl: "https://github.com/lucassavoia85/todo-react-avancado.git",
    demoUrl:"https://lucassavoia85.github.io/todo-react-avancado/"
  },
  

];
