import s from './Home.module.css'

import { FiUser, FiPhoneCall, FiBox, FiAward } from "react-icons/fi";

import { Button } from '../../components/Button/Button'

export const Home = (language: any) => {
  const lang = language.lang
  return (
    <main className={s.Home}>
      <div className={s.textsWrapper}>
        <h1>Pedro H. Bergamin</h1>
        <h2>{
          lang == 'eng' ? 
          <>FullStack Developer, SAP ABAP Assistant @Cognizant and Software Engineering Student @FIAP</> :
          <>Desenvolvedor FullStack, Assistente SAP ABAP @Cognizant e Estudante de Engenharia de Software @FIAP</>
        }</h2>
      </div>
      <div className={s.buttonsWrapper}>
        <Button 
          style='big' 
          title={
            lang == 'eng' ? 'About me'  : 'Sobre mim'
          } 
          description={
            lang == 'eng' ? 'Who I am, what I study and where I work.'  : 'Quem sou eu, o que estudo e onde trabalho.'
          }
          icon={<FiUser />}
          linkIcon='arrow'
          link='about' 
          redirect={false} 
        />
        <div className={s.smallButtons}>
          <Button 
            style='small' 
            title={
              lang == 'eng' ? 'Projects'  : 'Projetos'
            }  
            description={
              lang == 'eng' ? "Some of the projects I've built."   : 'Alguns dos projetos que construí.'
            } 
            icon={<FiBox />}
            linkIcon='arrow'
            link='projects' 
            redirect={false} 
          />
          <Button
            style='small'
            title={
              lang == 'eng' ? 'Achievements' : 'Conquistas'
            }
            description={
              lang == 'eng' ? 'Awards, recognitions and certificates.' : 'Premiações, reconhecimentos e certificados.'
            }
            icon={<FiAward />}
            linkIcon='arrow'
            link='achievements'
            redirect={false}
          />
          <Button 
            style='small' 
            title={
              lang == 'eng' ? 'Contact' : 'Contato'
            }
            description={
              lang == 'eng' ? 'Reach out or find me online.' : 'Fale comigo ou me encontre nas redes.'
            }
            icon={<FiPhoneCall />}
            linkIcon='arrow'
            link='contact' 
            redirect={false} 
          />
        </div>
      </div>
    </main>
  )
}
