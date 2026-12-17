import { render, screen } from '@testing-library/react'
import PublicView from '../components/PublicView'
import { encodeSheet } from '../lib/share'
import { sortScenes, sortCast, validate, SHEET_FIELDS } from '../lib/utils'

it('sorts scenes by time, then natural scene number, without mutating', () => {
  const list = [
    { scene_number: '10', scheduled_time: '09:00' },
    { scene_number: '2', scheduled_time: '09:00' },
    { scene_number: '30', scheduled_time: '07:00' },
  ]
  expect(sortScenes(list).map((s) => s.scene_number)).toEqual(['30', '2', '10'])
  expect(list[0].scene_number).toBe('10')
})

it('sorts cast by call time', () => {
  const list = [{ name: 'B', call_time: '10:00' }, { name: 'A', call_time: '06:30' }]
  expect(sortCast(list).map((c) => c.name)).toEqual(['A', 'B'])
})

it('requires every shoot detail and rejects whitespace', () => {
  expect(Object.keys(validate(SHEET_FIELDS, { location: '  ' }))).toEqual(['shoot_date', 'location', 'call_time'])
})

it('renders a shared sheet', () => {
  const token = encodeSheet({ shoot_date: '2026-12-20', location: 'Studio 4', call_time: '07:00', scenes: [], cast_members: [] })
  render(<PublicView token={token} />)
  expect(screen.getByText('Studio 4')).toBeInTheDocument()
  expect(screen.getByText('07:00')).toBeInTheDocument()
})

it('explains a damaged link', () => {
  render(<PublicView token="bad" />)
  expect(screen.getByRole('alert')).toHaveTextContent('damaged')
})
