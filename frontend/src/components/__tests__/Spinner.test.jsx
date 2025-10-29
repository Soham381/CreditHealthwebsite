import { describe, test, expect } from 'vitest'
import * as matchers from '@testing-library/jest-dom/matchers'
expect.extend(matchers)

import React from 'react'
import { render, screen } from '@testing-library/react'
import Spinner from '../Spinner'

describe('Spinner', () => {
  test('renders with default size and aria attributes', () => {
    render(<Spinner />)
    const el = screen.getByRole('status')
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('aria-label', 'Loading')
    // ensure class names for base and sm exist
    expect(el.className).toContain('spinner-base')
    expect(el.className).toContain('spinner-sm')
  })

  test('renders with custom size and label', () => {
    render(<Spinner size="md" label="Please wait" />)
    const el = screen.getByRole('status')
    expect(el).toHaveAttribute('aria-label', 'Please wait')
    expect(el.className).toContain('spinner-md')
  })
})
