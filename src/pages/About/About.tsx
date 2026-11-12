import s from './About.module.css'

import { Intro } from '../../components/Intro/Intro';
import { Career } from '../../components/CareerCard/Career';

export const About = (language: any) => {
  const lang = language.lang;
  const pt = lang == 'pt';
  return (
    <main className={s.About}>
      <Intro
        title={pt ? 'Sobre mim' : 'About me'}
        description={
          pt ?
          <>Sou desenvolvedor full stack e gosto de transformar problema em código. Trabalho mais com o ecossistema Node.js, principalmente React e NestJS, e na faculdade também escrevo bastante Java, Python e C#, em projetos de backend e análise de dados.<br/><br/>Faço Engenharia de Software na FIAP e estou na Cognizant desde novembro de 2024. Entrei como aprendiz em desenvolvimento e suporte técnico e hoje cuido da manutenção de sistemas corporativos em SAP ABAP.</> :
          <>I'm a full stack developer who likes turning problems into code. I mostly work in the Node.js ecosystem, especially React and NestJS, and at college I also write a lot of Java, Python and C# for backend and data analysis projects.<br/><br/>I'm studying Software Engineering at FIAP and have been at Cognizant since November 2024. I joined as an apprentice in development and technical support, and today I maintain enterprise systems in SAP ABAP.</>
        }
        language={lang}
      />
      <Career
        roles={[
          {
            id: 1,
            title: pt ? 'Assistente SAP ABAP' : 'SAP ABAP Assistant',
            company: 'Cognizant',
            date: pt ? 'Abr. 2026 - Presente' : 'Apr. 2026 - Present',
            bulletPoints: [
              <>{pt ? 'Cuido da manutenção e da evolução de sistemas corporativos em SAP ABAP. Analiso as regras de negócio e uso o debugging para achar e corrigir falhas.' : 'I maintain and evolve enterprise systems in SAP ABAP. I analyze business rules and use debugging to find and fix faults.'}</>,
              <>{pt ? 'Implemento correções e melhorias em funcionalidades que já existem e ajudo nas análises técnicas das demandas do negócio.' : 'I implement fixes and improvements to existing features and help with the technical analysis of business requests.'}</>,
            ]
          },
          {
            id: 2,
            title: pt ? 'Aprendiz em Desenvolvimento e Suporte Técnico' : 'Development and Technical Support Apprentice',
            company: 'Cognizant',
            date: pt ? 'Nov. 2024 - Fev. 2026' : 'Nov. 2024 - Feb. 2026',
            bulletPoints: [
              <>{pt ? 'Desenvolvi soluções internas com Power Apps e Power Automate para automatizar processos da empresa e deixar o dia a dia dos usuários mais rápido.' : 'I built internal solutions with Power Apps and Power Automate to automate company processes and speed up users\' day-to-day work.'}</>,
              <>{pt ? 'Criei uma automação de gestão de acessos que envolve mais de 3.000 usuários e ajuda nos controles de compliance e de segurança da informação.' : 'I created an access management automation that covers more than 3,000 users and supports compliance and information security controls.'}</>,
              <>{pt ? 'Dei suporte técnico a usuários da América Latina, em espanhol, e gerenciei os incidentes pelo ServiceNow.' : 'I gave technical support to users across Latin America, in Spanish, and handled incidents through ServiceNow.'}</>,
            ]
          }
        ]}
        language={lang}
      />
    </main>
  )
}
