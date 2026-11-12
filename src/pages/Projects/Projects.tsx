import { Intro } from "../../components/Intro/Intro"
import { LinkList } from "../../components/LinkList/LinkList";

export const Projects = (language: any) => {
  const lang = language.lang;

  return (
    <main>
      <Intro
        title={lang == 'pt' ? 'Projetos' : 'Projects'}
        description={
          lang == 'pt' ?
            <>Alguns dos projetos que construí. O resto está no meu <a href="https://github.com/phbrg?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub</a>.</> :
            <>Some of the projects I've built. The rest are on my <a href="https://github.com/phbrg?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub</a>.</>
        }
        language={lang}
      />
      <LinkList
        links={[
          {
            id: 1,
            type: 'a',
            link: 'https://github.com/phbrg/c-finance',
            title: 'C-Finance',
            date: 'Jun. 2026',
            description: lang == 'pt' ? 'Dashboard de finanças pessoais que roda local, para planejar receitas, despesas e investimentos, com projeções, análises e backup em JSON. Seus dados ficam com você.' : 'A personal finance dashboard that runs locally, to plan income, expenses and investments, with projections, analytics and JSON backups. Your data stays with you.',
            tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'AI Agents']
          },
          {
            id: 2,
            type: 'a',
            link: 'https://github.com/phbrg/zen-type',
            title: 'Zen Type',
            date: lang == 'pt' ? 'Mai. 2026' : 'May 2026',
            description: lang == 'pt' ? 'Clone minimalista do MonkeyType para quem digita em português. Feito com IA.' : 'A minimalist MonkeyType clone for typing in Portuguese. Built with AI.',
            tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'AI']
          },
          {
            id: 3,
            type: 'a',
            link: 'https://github.com/phbrg/sabaraapi',
            title: 'SabaraAPI',
            date: 'Jun. 2025',
            description: lang == 'pt' ? 'API que simula o sistema ERP de um hospital real, feita como projeto da faculdade.' : "An API that simulates a real hospital's ERP system, built as a college project.",
            tags: ['REST API', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy']
          },
          {
            id: 4,
            type: 'a',
            link: 'https://github.com/phbrg/shift-news',
            title: 'ShiftNews',
            date: 'Jun. 2024',
            description: lang == 'pt' ? 'API REST de um blog inspirado no TabNews, feita com Node.js (NestJS), Prisma e PostgreSQL.' : 'A REST API for a blog inspired by TabNews, built with Node.js (NestJS), Prisma and PostgreSQL.',
            tags: ['REST API', 'NestJS', 'Prisma', 'PostgreSQL', 'TypeScript']
          },
          {
            id: 5,
            type: 'a',
            link: 'https://github.com/phbrg/arkadius',
            title: 'Arkadius',
            date: lang == 'pt' ? 'Out. 2023' : 'Oct. 2023',
            description: lang == 'pt' ? 'Rede social em que cada pessoa cria e personaliza o próprio perfil e compartilha o link dele.' : 'A social network where you create and customize your own profile and share its link.',
            tags: ['MVC', 'Node.js', 'Sequelize.js', 'PostgreSQL', 'JavaScript']
          },
          {
            id: 6,
            type: 'a',
            link: 'https://github.com/phbrg/cashflow',
            title: 'Cashflow',
            date: 'Nov. 2023',
            description: lang == 'pt' ? 'Aplicação para controlar suas finanças e receber dicas de investimento.' : 'An app to track your finances and get investment tips.',
            tags: ['MVC', 'Node.js', 'Sequelize.js', 'PostgreSQL', 'JavaScript']
          },
        ]}
      />
    </main>
  )
}