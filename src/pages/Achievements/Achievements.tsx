import s from './Achievements.module.css'

import { FiAward } from 'react-icons/fi';

import { Intro } from '../../components/Intro/Intro';
import { Career } from '../../components/CareerCard/Career';

export const Achievements = (language: any) => {
  const lang = language.lang;
  const pt = lang == 'pt';

  return (
    <main className={s.Achievements}>
      <Intro
        title={pt ? 'Conquistas' : 'Achievements'}
        description={
          pt
            ? 'Premiações, reconhecimentos e certificados que conquistei.'
            : 'Awards, recognitions and certificates I have earned.'
        }
        language={lang}
      />
      {/* Mesmo card da Carreira. Para adicionar uma conquista, inclua um item aqui;
          bulletPoints e link (certificado) são opcionais. */}
      <Career
        heading={pt ? 'Premiações e reconhecimentos' : 'Awards and recognitions'}
        icon={<FiAward />}
        roles={[
          {
            id: 1,
            title: pt ? '2º lugar no NEXT FIAP 2026' : '2nd place at NEXT FIAP 2026',
            company: 'FIAP',
            description: pt
              ? 'O NEXT é o evento mais importante da FIAP. Meu grupo ficou em 2º lugar entre os alunos do 2º ano de Engenharia de Software.'
              : "NEXT is FIAP's most important event. My team placed 2nd among 2nd-year Software Engineering students.",
          },
          {
            id: 2,
            title: pt ? '1º lugar na Global Solution Space Connect FIAP 2026' : '1st place at Global Solution Space Connect FIAP 2026',
            company: 'FIAP',
            description: pt
              ? 'A Global Solution é uma das avaliações finais do semestre na FIAP, e todos os alunos competem entre si. Meu grupo ficou em 1º lugar.'
              : 'The Global Solution is one of the final assessments of the semester at FIAP, and all students compete against each other. My team placed 1st.',
            link: {
              href: encodeURI('/GS 05_2026 - SPACE CONNECT.pdf'),
              label: pt ? 'Ver certificado' : 'View certificate',
            },
          },
          {
            id: 3,
            title: pt ? '1º lugar na Global Solution Citizen Tech FIAP 2026' : '1st place at Global Solution Citizen Tech FIAP 2026',
            company: 'FIAP',
            description: pt
              ? 'A Global Solution do 2º semestre de 2026 foi mais uma avaliação final em que todos os alunos competem entre si. Meu grupo ficou em 1º lugar.'
              : 'The 2nd-semester 2026 Global Solution was another final assessment where all students compete against each other. My team placed 1st.',
            link: {
              href: encodeURI('/GS 11_2026 2SEMESTRE - CITIZEN TECH.pdf'),
              label: pt ? 'Ver certificado' : 'View certificate',
            },
          },
        ]}
        language={lang}
      />
    </main>
  )
}
