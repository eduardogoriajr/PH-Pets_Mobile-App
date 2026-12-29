import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'
import { initialPets, initialProducts, initialServices, initialBlogs } from '../data/mockData'

describe('PH PETS Mobile App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('has valid, non-empty mock data with /assets/ paths', () => {
    expect(initialPets.length).toBeGreaterThanOrEqual(10)
    expect(initialProducts.length).toBeGreaterThanOrEqual(6)
    expect(initialServices.length).toBeGreaterThanOrEqual(3)
    expect(initialBlogs.length).toBeGreaterThanOrEqual(3)

    for (const pet of initialPets) {
      expect(pet.image).toMatch(/^\/assets\//)
      expect(pet.sellerAvatar).toMatch(/^\/assets\//)
    }
    for (const prod of initialProducts) {
      expect(prod.image).toMatch(/^\/assets\//)
    }
  })

  it('renders Home Dashboard with user profile and quick actions', () => {
    render(<App />)
    expect(screen.getByText('Marco Santos')).toBeInTheDocument()
    expect(screen.getByText('Adopt')).toBeInTheDocument()
    expect(screen.getByText('Sell')).toBeInTheDocument()
    expect(screen.getByText('Products')).toBeInTheDocument()
    expect(screen.getByText('Services')).toBeInTheDocument()
    expect(screen.getByText('Pet Care Hub')).toBeInTheDocument()
  })

  it('navigates between bottom tabs (Bag, Account, Appointment, Message)', () => {
    render(<App />)

    fireEvent.click(screen.getByText('Bag'))
    expect(screen.getByText('My Bag')).toBeInTheDocument()

    fireEvent.click(screen.getByText('Account'))
    expect(screen.getByText('See Transactions')).toBeInTheDocument()

    fireEvent.click(screen.getByText('Appointment'))
    expect(screen.getByText('Appointments')).toBeInTheDocument()

    fireEvent.click(screen.getByText('Message'))
    expect(screen.getByText('Messages')).toBeInTheDocument()
  })

  it('opens Marketplace and filters pets by species', () => {
    render(<App />)
    fireEvent.click(screen.getByText('Adopt'))
    expect(screen.getByText('Pets looking for a new Home')).toBeInTheDocument()
    expect(screen.getByText('Kot')).toBeInTheDocument()
    expect(screen.getByText('Cute Askal')).toBeInTheDocument()

    // Filter by Dog
    fireEvent.click(screen.getByRole('button', { name: 'Dog' }))
    expect(screen.getByText('Cute Askal')).toBeInTheDocument()
    expect(screen.queryByText('Kot')).not.toBeInTheDocument()
  })

  it('switches user role and opens About PH Pets modal in Profile', () => {
    render(<App />)
    fireEvent.click(screen.getByText('Account'))

    fireEvent.click(screen.getByText('Seller Mode'))
    expect(screen.getByText('Switched to Seller Mode')).toBeInTheDocument()

    fireEvent.click(screen.getByText('About PH Pets'))
    expect(screen.getByText('PH PETS — Prototype v1.0')).toBeInTheDocument()
  })
})
