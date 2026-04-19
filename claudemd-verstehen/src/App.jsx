import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Chapter1 from './components/chapters/Chapter1.jsx'
import Chapter2 from './components/chapters/Chapter2.jsx'
import Chapter3 from './components/chapters/Chapter3.jsx'
import Chapter4 from './components/chapters/Chapter4.jsx'
import Chapter5 from './components/chapters/Chapter5.jsx'
import Chapter6 from './components/chapters/Chapter6.jsx'
import Chapter7 from './components/chapters/Chapter7.jsx'
import Universum from './components/Universum.jsx'
import Glossar from './components/Glossar.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const scrolled = h.scrollTop
      const height = h.scrollHeight - h.clientHeight
      setProgress(height > 0 ? (scrolled / height) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Nav progress={progress} />
      <main>
        <Hero />
        <Chapter1 />
        <Chapter2 />
        <Chapter3 />
        <Chapter4 />
        <Chapter5 />
        <Chapter6 />
        <Chapter7 />
        <Universum />
        <Glossar />
      </main>
      <Footer />
    </>
  )
}
