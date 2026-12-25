import React from 'react'
import { render, screen } from '@testing-library/react'

import HomePage from '../../src/app/home-page'
import { team } from '../../src/data/team'
import { charityName, siteConfig } from '../../src/lib/site.config'

describe('HomePage (app/home-page)', () => {
  it("shows the charity's mission in its own words", () => {
    render(<HomePage />)
    expect(screen.getByRole('heading', { name: 'Our mission' })).toBeInTheDocument()
    expect(screen.getByText(siteConfig.mission)).toBeInTheDocument()
  })

  it('shows the legal name and EIN', () => {
    render(<HomePage />)
    expect(screen.getByText(charityName)).toBeInTheDocument()
    expect(screen.getByText(siteConfig.ein)).toBeInTheDocument()
  })

  it('shows the Team section only when there are members to show', () => {
    const { container } = render(<HomePage />)
    expect(container.querySelector('#team') !== null).toBe(team.length > 0)
  })

  it('says who receives messages, next to a working email link', () => {
    render(<HomePage />)
    expect(screen.getByRole('link', { name: 'Email us' })).toHaveAttribute(
      'href',
      expect.stringContaining(`mailto:${siteConfig.contactEmail}`)
    )
    expect(
      screen.getByText(new RegExp(`Messages go to ${siteConfig.supportedBy.name}`))
    ).toBeInTheDocument()
  })
})
