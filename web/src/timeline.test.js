import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createTimeline, handoverAt, projectAt, screenAt } from './timeline.js'

/** Equal, give or take floating point noise */
const same = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`)
const make = (...counts) => counts.map((n) => ({ screens: Array(n).fill('') }))
const line = createTimeline(make(3, 4, 3), make(4, 4, 3))

test('every project starts on its first screen and ends on its last', () => {
  for (const p of [...line.web, ...line.app]) {
    same(screenAt(p, p.start), 0)
    same(screenAt(p, p.end), p.count - 1)
  }
})

test('each project is alone on screen for its whole stay', () => {
  for (const placed of [line.web, line.app])
    placed.forEach((p, i) => {
      same(projectAt(placed, p.start), i)
      same(projectAt(placed, p.end), i)
    })
})

test('the phone only replaces the computer after the last site', () => {
  same(handoverAt(line, line.web.at(-1).end), 0)
  same(handoverAt(line, line.app[0].start), 1)
})

test('scrolling before the start or past the end stays in range', () => {
  same(projectAt(line.web, -3), 0)
  same(projectAt(line.app, 999), 2)
  same(screenAt(line.web[0], -3), 0)
})
