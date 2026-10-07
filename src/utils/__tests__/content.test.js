import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import projects from '../projects'
import works from '../works'
import achievements from '../achievements'
import header from '../header'
import mySelf from '../mySelf'
import { litePalettes, getPalettes } from '../palettes'

const here = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.resolve(here, '../../../public')
const assetExists = (p) => fs.existsSync(path.join(publicDir, p.replace(/^\//, '')))

describe('projects', () => {
  it('has at least one project', () => {
    expect(projects.list.length).toBeGreaterThan(0)
  })

  it.each(projects.list.map((p) => [p.title, p]))('%s has complete content', (_title, p) => {
    for (const key of ['image', 'label', 'title', 'description', 'whatItDoes', 'link', 'whyItMatters']) {
      expect(p[key], key).toBeTruthy()
    }
    expect(p.features.length).toBeGreaterThan(0)
    expect(p.techs.length).toBeGreaterThan(0)
    expect(p.link).toMatch(/^https:\/\/github\.com\/krishrathi08\/[\w.-]+$/)
  })

  it('has unique titles and links', () => {
    expect(new Set(projects.list.map((p) => p.title)).size).toBe(projects.list.length)
    expect(new Set(projects.list.map((p) => p.link)).size).toBe(projects.list.length)
  })

  it('points every image at a file that exists in public/', () => {
    for (const p of projects.list) expect(assetExists(p.image), p.image).toBe(true)
  })
})

describe('works and achievements', () => {
  it('experience entries have title, label, description and existing images', () => {
    for (const w of works.experiences) {
      expect(w.title).toBeTruthy()
      expect(w.label).toBeTruthy()
      expect(w.description).toBeTruthy()
      expect(assetExists(w.image), w.image).toBe(true)
    }
  })

  it('achievements have unique ids', () => {
    const ids = achievements.items.map((a) => a.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('header and assets', () => {
  it('menu ids match the section ids rendered in App.jsx', () => {
    const app = fs.readFileSync(path.resolve(here, '../../App.jsx'), 'utf8')
    for (const menu of header.menus) {
      expect(app, menu.id).toContain(`id="${menu.id}"`)
    }
  })

  it('profile and logo images exist', () => {
    expect(assetExists(mySelf.image)).toBe(true)
    expect(assetExists(header.logo.src)).toBe(true)
  })
})

describe('palettes', () => {
  it('every palette defines four layers as hex colours', () => {
    for (const palette of litePalettes) {
      for (const layer of ['layer1', 'layer2', 'layer3', 'layer4']) {
        expect(palette[layer]).toMatch(/^#[0-9a-fA-F]{3,8}$/)
      }
    }
  })

  it('getPalettes returns the light palettes', () => {
    expect(getPalettes()).toBe(litePalettes)
  })
})
