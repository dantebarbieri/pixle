import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ToggleColorMode from './utils/ToggleColorMode'
import artworks from './tmp/artworks.json'

describe('Pixle', () => {
  it('renders the SVG logo and switches color mode', async () => {
    const user = userEvent.setup()
    const { container } = render(<ToggleColorMode />)

    expect(screen.getByRole('heading', { name: 'Pixle' })).toBeVisible()
    expect(container.querySelector('svg.logo')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Artwork name' })).toBeEnabled()

    await user.click(screen.getAllByTestId('LightModeIcon')[1])
    expect(screen.getAllByTestId('DarkModeIcon')).toHaveLength(2)
  })

  it('finishes after six skips and shares the score', async () => {
    const user = userEvent.setup()
    render(<ToggleColorMode />)

    const skip = screen.getByRole('button', { name: 'Skip' })
    const guess = screen.getByRole('button', { name: 'Guess' })
    const input = screen.getByRole('combobox', { name: 'Artwork name' })
    for (let count = 0; count < 5; count++) {
      await user.click(skip)
    }
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.click(skip)

    expect(skip).toBeDisabled()
    expect(guess).toBeDisabled()
    expect(input).toBeDisabled()
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('Your Score')).toBeVisible()
    await user.click(within(dialog).getByRole('button', { name: 'Share' }))
    expect(await navigator.clipboard.readText()).toBe(
      '#Pixle #0\n\n\u{1f5bc}\ufe0f' + '\u{1f7e6}'.repeat(6),
    )
  })

  it('accepts a correct autocomplete guess and reveals the artwork', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const user = userEvent.setup()
    render(<ToggleColorMode />)
    const answer = [...artworks].sort((a, b) => a.title.localeCompare(b.title))[0]
    const guess = screen.getByRole('button', { name: 'Guess' })
    const image = screen.getByAltText(answer.title)
    fireEvent.load(image)
    expect(image).not.toBeVisible()

    await user.type(screen.getByRole('combobox', { name: 'Artwork name' }), answer.title)
    await user.click(await screen.findByRole('option', { name: answer.title }))
    await user.click(guess)

    expect(screen.getByRole('dialog')).toBeVisible()
    expect(guess).toBeDisabled()
    expect(image).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Share' }))
    expect(await navigator.clipboard.readText()).toBe(
      '#Pixle #0\n\n\u{1f5bc}\ufe0f\u{1f7e9}' + '\u2b1c'.repeat(5),
    )
  })
})
