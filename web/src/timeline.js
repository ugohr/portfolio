/**
 * The scroll story, as pure functions. One unit is one viewport height of
 * scroll, 0 being the moment the stage sticks to the top of the window.
 */
const HOLD = 0.35 // a project's first and last screens stay still this long
const STEP = 0.42 // from one screen to the next
const SWITCH = 0.45 // from one project to the next
const HANDOVER = 1.1 // the computer leaves, the phone comes

const clamp = (x) => Math.min(1, Math.max(0, x))
export const ease = (x) => {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}

const place = (projects, from) => {
  let cursor = from
  return projects.map(({ screens }, i) => {
    if (i > 0) cursor += SWITCH
    const start = cursor
    cursor += HOLD * 2 + (screens.length - 1) * STEP
    return { start, end: cursor, count: screens.length }
  })
}

export const createTimeline = (sites, apps) => {
  const web = place(sites, 0.15)
  const handover = { start: web.at(-1).end }
  handover.end = handover.start + HANDOVER
  const app = place(apps, handover.end)
  return { web, handover, app, total: app.at(-1).end }
}

/** Which screen of a project shows, 1.5 being halfway from the 2nd to the 3rd */
export const screenAt = ({ start, count }, u) => {
  let position = 0
  for (let k = 0; k < count - 1; k++)
    position += ease((u - start - HOLD - k * STEP) / (STEP * 0.75))
  return position
}

/** Which project of a device shows, fractional during a switch */
export const projectAt = (placed, u) =>
  placed
    .slice(1)
    .reduce((sum, { start }) => sum + ease((u - start + SWITCH) / SWITCH), 0)

/** 0 while the computer is there, 1 once the phone has replaced it */
export const handoverAt = ({ handover }, u) =>
  clamp((u - handover.start) / (handover.end - handover.start))
