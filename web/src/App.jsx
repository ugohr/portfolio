import { useSyncExternalStore } from 'react'
import { Contact } from '@/components/Contact'
import { Projects } from '@/components/Projects'
import { Skills } from '@/components/Skills'
import { Stage } from '@/components/Stage'

const query = window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (onChange) => {
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export const App = () => {
  const reducedMotion = useSyncExternalStore(subscribe, () => query.matches)

  return (
    <>
      <header className="header">
        <a
          className="button"
          href="#contact"
        >
          Me contacter
        </a>
      </header>
      <main>
        <section className="hero">
          <h1 className="hero-name">Ugo Hombourger</h1>
          <div className="hero-text">
            <p className="hero-role">Développeur mobile et web</p>
            <p className="hero-intro">
              Je crée des applications iOS et Android, du premier écran à leur
              publication sur les stores, et les sites qui vont avec.
            </p>
          </div>
        </section>
        {reducedMotion ? <Projects /> : <Stage />}
        <Skills />
      </main>
      <Contact />
    </>
  )
}
