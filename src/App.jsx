import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Nav from './sections/Nav'
import Story from './sections/Story'
import About from './sections/About'
import Experience from './sections/Experience'
import Built from './sections/Built'
import Skills from './sections/Skills'
import Work from './sections/Work'
import Playground from './sections/Playground'
import Contact from './sections/Contact'
import NotFound from './sections/NotFound'

function Home() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, anchors: true })
    return () => lenis.destroy()
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Story />
        <About />
        <Experience />
        <Built />
        <Skills />
        <Work />
        <Playground />
      </main>
      <Contact />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<Home />} />
        {/* The old site had a separate projects page. */}
        <Route path="/projects" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MotionConfig>
  )
}
