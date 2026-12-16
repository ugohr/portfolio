import { useEffect, useRef, useState } from 'react'
import jsLogo from '../images/js-logo.png'
import htmlLogo from '../images/html-logo.png'
import cssLogo from '../images/css-logo.png'
import phpLogo from '../images/php-logo.png'
import sqlLogo from '../images/sql-logo.png'
import reactLogo from '../images/react-logo.png'
import laravelLogo from '../images/laravel-logo.png'
import firebaseLogo from '../images/firebase-logo.png'
import agenceMna from '../images/agence-mna.png'
import switupScreenshot from '../images/switup.png'
import githubLogo from '../images/github-logo.png'

function Home() {
  const [offset, setOffset] = useState(0)
  const [hideTechnologies, setHideTechnologies] = useState(true)

  const skillsRef = useRef(null)

  useEffect(() => {
    document.title = 'Ugo H.'

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault()
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth',
        })
      })
    })

    const onScroll = () => setOffset(window.scrollY)
    window.removeEventListener('scroll', onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (offset >= skillsRef.current.offsetTop && hideTechnologies === true)
      setHideTechnologies(false)
  }, [offset, hideTechnologies])

  return (
    <div className="app">
      <div id="content">
        <div id="intro">
          <span
            id="intro-title"
            ref={skillsRef}
          >
            Ugo H.
          </span>
          <span id="intro-subtitle">Développeur Mobile et Web</span>
          <a
            id="intro-contact"
            href="mailto:ugohbg+portfolio@gmail.com"
          >
            Me contacter
          </a>
        </div>
        <div id="skills">
          <div className="section-header">
            <span className="section-title">Mes compétences</span>
          </div>
          <div id="skills-content">
            <div className="skills-col">
              <p className="skills-col-title">Langages</p>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={jsLogo}
                  alt="JavaScript"
                  className="skill-image"
                />
                <span className="skill-name">JavaScript</span>
              </div>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={htmlLogo}
                  alt="HTML"
                  className="skill-image"
                />
                <span className="skill-name">HTML</span>
              </div>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={cssLogo}
                  alt="CSS"
                  className="skill-image"
                />
                <span className="skill-name">CSS</span>
              </div>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={phpLogo}
                  alt="PHP"
                  className="skill-image"
                />
                <span className="skill-name">PHP</span>
              </div>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={sqlLogo}
                  alt="SQL"
                  className="skill-image"
                />
                <span className="skill-name">SQL</span>
              </div>
              <p className="skills-col-title">Bibliothèque</p>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={reactLogo}
                  alt="React.js"
                  className="skill-image"
                />
                <span className="skill-name">React</span>
              </div>
            </div>
            <div className="skills-col">
              <p className="skills-col-title">Frameworks</p>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={reactLogo}
                  alt="React Native"
                  className="skill-image"
                />
                <span className="skill-name">React Native</span>
              </div>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={laravelLogo}
                  alt="Laravel"
                  className="skill-image"
                />
                <span className="skill-name">Laravel</span>
              </div>
              <p className="skills-col-title">Cloud</p>
              <div
                className={'skill' + (hideTechnologies ? ' skill-hidden' : '')}
              >
                <img
                  src={firebaseLogo}
                  alt="Firebase"
                  className="skill-image"
                />
                <span className="skill-name">Firebase</span>
              </div>
            </div>
          </div>
        </div>
        <div id="experience">
          <div className="section-header">
            <span className="section-title">Mon expérience</span>
          </div>
          <div className="experience">
            <div className="experience-image-container">
              <img
                src={agenceMna}
                alt="Agence MNA"
                className="experience-image"
              />
            </div>
            <div className="experience-content">
              <p className="experience-name">Marc Nicolas Architectures</p>
              <p className="experience-description">
                Refonte complète du site web en utilisant des technologies
                modernes
              </p>
              <p className="experience-keywords">Full-Stack, Laravel</p>
              <a
                href="https://agence-mna.com"
                target="_blank"
                rel="noreferrer"
                className="experience-link"
              >
                Lien vers le site
              </a>
            </div>
          </div>
          <div className="experience-separator"></div>
          <div className="experience">
            <div className="experience-image-container">
              <img
                src={switupScreenshot}
                alt="Switup"
                className="experience-image"
              />
            </div>
            <div className="experience-content">
              <p className="experience-name">Switup</p>
              <p className="experience-description">
                Application mobile cross-platform pour suivre ses entraînements
                sportifs
                <br />
                Inclut le suivi de la nutrition, des mensurations et des
                objectifs sportifs.
              </p>
              <p className="experience-keywords">
                Mobile, React Native, JavaScript
              </p>
              <div className="experience-links">
                <a
                  href="https://apps.apple.com/tt/app/switup-musculation-fitness/id1551956246"
                  target="_blank"
                  rel="noreferrer"
                  className="experience-link"
                >
                  iOS
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.switup"
                  target="_blank"
                  rel="noreferrer"
                  className="experience-link"
                >
                  Android
                </a>
              </div>
            </div>
          </div>
        </div>
        <footer></footer>
      </div>
      <nav id="sidebar-nav">
        <div id="links">
          <a href="#intro">Présentation</a>
          <a href="#skills">Compétences</a>
          <a href="#experience">Expérience</a>
        </div>
        <div id="logos">
          <a href="https://github.com/ugohr">
            <img
              src={githubLogo}
              alt="GitHub"
              width={20}
              height={20}
            />
          </a>
        </div>
      </nav>
    </div>
  )
}

export default Home
