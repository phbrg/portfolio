import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Toaster } from "sonner"

import { Header } from "./components/Header/Header";
// import { Footer } from "./components/Footer/Footer";

import { Home } from "./pages/Home/Home";
import { About } from "./pages/About/About";
import { Projects } from "./pages/Projects/Projects";
import { Achievements } from "./pages/Achievements/Achievements";
import { Contact } from "./pages/Contact/Contact";
import { NotFound } from "./pages/NotFound/NotFound";

function App() {
  const [lang, setLang] = useState(window.location.href.split('/')[3]);
  useEffect(() => {
    if(!['pt', 'eng'].includes(lang.toLowerCase())) {
      window.location.href = '/pt'
    } else {
      setLang(lang)
    }

  }, [lang]);

  return (
    <>
      <Toaster richColors />
      <BrowserRouter>
        <Header lang={lang}/>
        <Routes>
          <Route path={`/${lang}`} element={<Home lang={lang} />} />
          <Route path={`/${lang}/about`} element={<About lang={lang} />} />
          <Route path={`/${lang}/projects`} element={<Projects lang={lang} />} />
          <Route path={`/${lang}/achievements`} element={<Achievements lang={lang} />} />
          <Route path={`/${lang}/contact`} element={<Contact lang={lang} />} />
          <Route path={`/${lang}/*`} element={<NotFound lang={lang} />} />
        </Routes>
        {/* <Footer /> */}
      </BrowserRouter>
    </>
  )
}

export default App
