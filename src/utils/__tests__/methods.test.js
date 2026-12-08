import { afterEach, describe, expect, it, vi } from 'vitest'
import { openLink, scrollTo } from '../methods'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('openLink', () => {
  it('opens the link in a new tab by default', () => {
    const open = vi.fn()
    vi.stubGlobal('window', { open })
    openLink('https://example.com')
    expect(open).toHaveBeenCalledWith('https://example.com', '_blank')
  })

  it('honours an explicit target', () => {
    const open = vi.fn()
    vi.stubGlobal('window', { open })
    openLink('https://example.com', '_self')
    expect(open).toHaveBeenCalledWith('https://example.com', '_self')
  })
})

describe('scrollTo', () => {
  it('smooth-scrolls the element with the given id into view', () => {
    const scrollIntoView = vi.fn()
    const getElementById = vi.fn(() => ({ scrollIntoView }))
    vi.stubGlobal('document', { getElementById })
    scrollTo('my-work')
    expect(getElementById).toHaveBeenCalledWith('my-work')
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })
})
