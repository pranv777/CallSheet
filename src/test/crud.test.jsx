import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ItemManager from '../components/ItemManager'
import * as api from '../lib/api'
import { SCENE_FIELDS, CAST_FIELDS, sortScenes, sortCast } from '../lib/utils'

vi.mock('../lib/api')

const cases = [
  { noun: 'scene', table: 'scenes', fields: SCENE_FIELDS, sort: sortScenes,
    row: { id: '1', scene_number: '12', description: 'Rooftop', scheduled_time: '09:00:00' } },
  { noun: 'cast member', table: 'cast_members', fields: CAST_FIELDS, sort: sortCast,
    row: { id: '1', name: 'Asha', character_name: 'Mira', call_time: '08:00:00' } },
]

describe.each(cases)('$noun CRUD', ({ noun, table, fields, sort, row }) => {
  const [first, second, time] = fields
  const setup = (items = []) => {
    render(<ItemManager title="List" noun={noun} table={table} sheetId="s1" fields={fields} sort={sort} initialItems={items} />)
    return userEvent.setup()
  }
  async function fill(user) {
    await user.type(screen.getByLabelText(first.label), row[first.name])
    await user.type(screen.getByLabelText(second.label), row[second.name])
    await user.type(screen.getByLabelText(time.label), '09:00')
    await user.click(screen.getByRole('button', { name: `Add ${noun}` }))
  }

  it('shows an empty state and validates required fields', async () => {
    const user = setup()
    expect(screen.getByText(`No ${noun}s yet. Add the first one below.`)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: `Add ${noun}` }))
    for (const f of fields) expect(screen.getByText(`${f.label} is required`)).toBeInTheDocument()
    expect(api.insertRow).not.toHaveBeenCalled()
  })

  it('adds', async () => {
    api.insertRow.mockResolvedValue(row)
    const user = setup()
    await fill(user)
    expect(api.insertRow).toHaveBeenCalledWith(table, expect.objectContaining({ call_sheet_id: 's1', [first.name]: row[first.name] }))
    expect(await screen.findByText(row[first.name])).toBeInTheDocument()
  })

  it('edits', async () => {
    api.updateRow.mockResolvedValue({ ...row, [first.name]: '99' })
    const user = setup([row])
    await user.click(screen.getByRole('button', { name: `Edit ${row[first.name]}` }))
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(api.updateRow).toHaveBeenCalledWith(table, '1', expect.any(Object))
    expect(await screen.findByText('99')).toBeInTheDocument()
  })

  it('deletes after confirmation', async () => {
    api.deleteRow.mockResolvedValue(row)
    const user = setup([row])
    await user.click(screen.getByRole('button', { name: `Delete ${row[first.name]}` }))
    await user.click(screen.getByRole('button', { name: 'Confirm delete' }))
    expect(api.deleteRow).toHaveBeenCalledWith(table, '1')
    expect(screen.queryByText(row[first.name])).not.toBeInTheDocument()
  })

  it('shows save errors', async () => {
    api.insertRow.mockRejectedValue(new Error('denied'))
    const user = setup()
    await fill(user)
    expect(await screen.findByRole('alert')).toHaveTextContent('denied')
  })
})
