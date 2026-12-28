export interface Project {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  image: string;
  repoUrl: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: "compendio-dnd",
    title: "Compêndio Interativo de D&D",
    summary:
      "Guia de referência rápida para raças e classes de D&D 5e com busca dinâmica, filtragem por categorias e otimização de performance avaliada com Lighthouse.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/compendio-dnd.png",
    repoUrl: "https://github.com/lucassavoia85/compendio-dnd.git",
    demoUrl: "https://lucassavoia85.github.io/compendio-dnd/",
  },
  {
    id: "lista-de-tarefas",
    title: "Lista de Tarefas",
    summary:
      "Aplicação web em Next.js 15 (App Router), React e TypeScript para gerenciar tarefas, com testes automatizados (Jest e React Testing Library), CI/CD no GitHub Actions e deploy na Vercel.",
    stack: ["Next.js", "React", "TypeScript", "Jest", "React Testing Library"],
    image: "/projects/lista-de-tarefas.png",
    repoUrl: "https://github.com/lucassavoia85/lista-de-tarefas.git",
    demoUrl: "https://lista-de-tarefas-rho-rosy.vercel.app",
  },
  {
    id: "todo-react-avancado",
    title: "To-do List em React",
    summary:
      "Gerenciador de tarefas em React e JavaScript focado em gerenciamento de estado, organização de componentes e integração com API para operações de criação, leitura, atualização e remoção.",
    stack: ["React", "JavaScript", "CSS"],
    image: "/projects/todo-react-avancado.png",
    repoUrl: "https://github.com/lucassavoia85/todo-react-avancado.git",
    demoUrl: "https://lucassavoia85.github.io/todo-react-avancado/",
  },
];