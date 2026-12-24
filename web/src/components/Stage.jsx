import { useEffect, useRef } from 'react'
import { Laptop, Phone } from '@/components/Devices'
import { ProjectInfo } from '@/components/ProjectInfo'
import { APPS, SITES } from '@/projects'
import {
  createTimeline,
  ease,
  handoverAt,
  projectAt,
  screenAt,
} from '@/timeline'

const TIMELINE = createTimeline(SITES, APPS)
const HERO_COLOR = '#f4a9c0'
const COLORS = [HERO_COLOR, ...SITES, ...APPS].map((c) => c.color ?? c)

const colorAt = (position) => {
  const i = Math.min(Math.floor(position), COLORS.length - 2)
  const part = ((position - i) * 100).toFixed(1)
  return `color-mix(in oklab, ${COLORS[i + 1]} ${part}%, ${COLORS[i]})`
}

/** Pages scroll on the computer, screens are pushed sideways on the phone. */
const SHOT_TRANSFORMS = {
  web: (d) => `translate3d(0, ${d * 100}%, 0)`,
  app: (d) => `translate3d(${d * (d > 0 ? 100 : 30)}%, 0, 0)`,
}

const moveScreens = (device, kind, u) => {
  const placed = TIMELINE[kind]
  const position = projectAt(placed, u)
  const shrink = 1 - 0.14 * Math.sin(Math.PI * (position % 1))
  device.querySelectorAll('.slide').forEach((slide, i) => {
    const offset = i - position
    slide.style.visibility = Math.abs(offset) < 1 ? 'inherit' : 'hidden'
    slide.style.transform = `translate3d(${
      offset * 100
    }%, 0, 0) scale(${shrink})`
    const screen = screenAt(placed[i], u)
    slide.querySelectorAll('.shot').forEach((shot, k) => {
      shot.style.transform = SHOT_TRANSFORMS[kind](k - screen)
    })
  })
  return position
}

const Slides = ({ projects }) =>
  projects.map(({ id, screens }) => (
    <div
      className="slide"
      key={id}
    >
      {screens.map((src) => (
        <img
          className="shot"
          key={src}
          src={src}
          alt=""
          decoding="sync"
        />
      ))}
    </div>
  ))

export const Stage = () => {
  const section = useRef(null)
  const stage = useRef(null)
  const laptop = useRef(null)
  const phone = useRef(null)
  const infos = useRef(null)

  useEffect(() => {
    let frame = 0
    let last = 0
    let current = null

    const render = (u) => {
      const site = moveScreens(laptop.current, 'web', u)
      const app = moveScreens(phone.current, 'app', u)
      const handover = handoverAt(TIMELINE, u)
      const opening = ease((u + 0.55) / 0.65)
      const closing = ease(handover / 0.45)
      const leaving = ease((handover - 0.2) / 0.45)
      const coming = ease((handover - 0.25) / 0.65)

      const { style: computer } = laptop.current
      computer.setProperty('--lid', `${-88 * (1 - opening + closing)}deg`)
      computer.transform = `scale(${0.8 + 0.2 * opening - 0.3 * leaving})`
      computer.opacity = 1 - leaving
      computer.visibility = leaving < 1 ? 'visible' : 'hidden'

      const { style: mobile } = phone.current
      mobile.transform = `translate3d(0, ${(1 - coming) * 130}%, 0) rotate(${
        (1 - coming) * 16
      }deg) scale(${1.25 - 0.25 * coming})`
      mobile.visibility = coming > 0 ? 'visible' : 'hidden'

      document.documentElement.style.setProperty(
        '--page',
        colorAt(ease((u + 0.8) / 0.8) + site + ease(handover) + app),
      )

      let active = -1
      if (u > -0.3 && handover < 0.15) active = Math.round(site)
      if (handover > 0.8) active = SITES.length + Math.round(app)
      Array.from(infos.current.children).forEach((info, i) =>
        info.toggleAttribute('data-active', i === active),
      )
    }

    const tick = (now) => {
      const target =
        -section.current.getBoundingClientRect().top /
        stage.current.offsetHeight
      // Ease towards the scroll position, so that a mouse wheel's jumps are smooth
      const step = 1 - Math.exp(-Math.min(now - last, 50) / 70)
      last = now
      current = current === null ? target : current + (target - current) * step
      if (Math.abs(target - current) < 0.0005) current = target
      if (current > -1.2 && current < TIMELINE.total + 1.2) render(current)
      frame = current === target ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    render(-1)
    wake()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      document.documentElement.style.removeProperty('--page')
    }
  }, [])

  /** Tabbing to a project's link brings that project on screen. */
  const reveal = ({ start }) => {
    const top = section.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (start + 0.1) * stage.current.offsetHeight })
  }

  const info = (project, placed) => (
    <ProjectInfo
      key={project.id}
      project={project}
      onFocus={(e) => {
        if (!e.currentTarget.hasAttribute('data-active')) reveal(placed)
      }}
    />
  )

  return (
    <section
      ref={section}
      style={{ height: `calc(${TIMELINE.total + 1} * 100svh)` }}
    >
      <h2 className="visually-hidden">Sites web et applications mobiles</h2>
      <div
        className="stage"
        ref={stage}
      >
        <div className="devices">
          <Laptop ref={laptop}>
            <Slides projects={SITES} />
          </Laptop>
          <Phone ref={phone}>
            <Slides projects={APPS} />
          </Phone>
        </div>
        <div
          className="infos"
          ref={infos}
        >
          {SITES.map((project, i) => info(project, TIMELINE.web[i]))}
          {APPS.map((project, i) => info(project, TIMELINE.app[i]))}
        </div>
      </div>
    </section>
  )
}
