import { describe, test, expect, vi } from 'vitest'
import * as matchers from '@testing-library/jest-dom/matchers'
expect.extend(matchers)

import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from '../Button'

describe('Button', () => {
  test('renders children and handles click', async () => {
    const handle = vi.fn()
    render(<Button onClick={handle}>Click me</Button>)
    const btn = screen.getByRole('button', { name: /click me/i })
    expect(btn).toBeInTheDocument()
    fireEvent.click(btn)
    expect(handle).toHaveBeenCalledTimes(1)
  })

  test('shows spinner and loadingText when loading', () => {
    render(<Button loading={true} loadingText="Working...">Submit</Button>)
    const btn = screen.getByRole('button', { name: /working.../i })
    expect(btn).toBeDisabled()
    // spinner should be present
    const spinner = screen.getByRole('status')
    expect(spinner).toBeInTheDocument()
  })
})
