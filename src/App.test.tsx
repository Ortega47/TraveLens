import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('TraveLens App', () => {
  it('renders the header with TraveLens branding', () => {
    render(<App />)
    expect(screen.getByText('TraveLens')).toBeInTheDocument()
    expect(screen.getByText('Descubre. Planifica. Viaja.')).toBeInTheDocument()
  })

  it('renders destination cards', () => {
    render(<App />)
    expect(screen.getByText('París')).toBeInTheDocument()
    expect(screen.getByText('Tokio')).toBeInTheDocument()
    expect(screen.getByText('Roma')).toBeInTheDocument()
  })

  it('filters destinations by search text', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Buscar destino o país...')
    fireEvent.change(input, { target: { value: 'París' } })
    expect(screen.getByText('París')).toBeInTheDocument()
    expect(screen.queryByText('Tokio')).not.toBeInTheDocument()
  })

  it('filters destinations by tag', () => {
    render(<App />)
    fireEvent.click(screen.getByText('playa'))
    expect(screen.getByText('Bali')).toBeInTheDocument()
    expect(screen.queryByText('Tokio')).not.toBeInTheDocument()
  })

  it('adds a destination to the itinerary', () => {
    render(<App />)
    const addButtons = screen.getAllByRole('button', { name: /Agregar al Día/i })
    fireEvent.click(addButtons[0])
    expect(screen.getByText('✓ Agregado')).toBeInTheDocument()
  })

  it('adds a new day to the itinerary', () => {
    render(<App />)
    fireEvent.click(screen.getByText('+ Día'))
    expect(screen.getByText('Día 2')).toBeInTheDocument()
  })

  it('shows empty itinerary message initially', () => {
    render(<App />)
    expect(screen.getByText('Tu itinerario está vacío. ¡Agrega destinos!')).toBeInTheDocument()
  })

  it('clears search when clear button is clicked', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Buscar destino o país...')
    fireEvent.change(input, { target: { value: 'París' } })
    const clearBtn = screen.getByLabelText('Limpiar búsqueda')
    fireEvent.click(clearBtn)
    expect(input).toHaveValue('')
  })
})
