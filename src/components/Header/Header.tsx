import s from './Header.module.css'

export const Header = (language: any) => {
  const lang = language.lang
  const pt = lang == 'pt';
  return (
    <header className={s.Header}>
      <a
        href={pt ? '/eng' : '/pt'}
        lang={pt ? 'en' : 'pt-BR'}
        aria-label={pt ? 'Switch to English' : 'Mudar para português'}
      >
        {pt ? 'en-US' : 'pt-BR'}
      </a>
    </header>
  )
}
