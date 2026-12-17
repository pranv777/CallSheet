import { insertRow, updateRow, deleteRow, getSheet, listSheets } from '../lib/api'
import { encodeSheet, decodeSheet } from '../lib/share'

const details = { shoot_date: '2026-12-20', location: 'Café – स्टूडियो', call_time: '07:00' }
beforeEach(() => localStorage.clear())
afterEach(() => vi.restoreAllMocks())

it('persists sheet, scene and cast CRUD', async () => {
  const sheet = await insertRow('call_sheets', details)
  for (const [table, row] of [
    ['scenes', { scene_number: '1', description: 'Roof', scheduled_time: '09:00' }],
    ['cast_members', { name: 'Asha', character_name: 'Mira', call_time: '08:00' }],
  ]) {
    const { id } = await insertRow(table, { ...row, call_sheet_id: sheet.id })
    await updateRow(table, id, { [Object.keys(row)[0]]: 'new' })
    expect((await getSheet(sheet.id))[table][0][Object.keys(row)[0]]).toBe('new')
    await deleteRow(table, id)
    expect((await getSheet(sheet.id))[table]).toEqual([])
  }
  await deleteRow('call_sheets', sheet.id)
  expect(await listSheets()).toEqual([])
})

it('reports unreadable data without overwriting it', async () => {
  localStorage.setItem('call-sheets', 'broken')
  await expect(insertRow('call_sheets', details)).rejects.toThrow('cannot be read')
  expect(localStorage.getItem('call-sheets')).toBe('broken')
})

it('reports a failed save', async () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota') })
  await expect(insertRow('call_sheets', details)).rejects.toThrow('full or blocked')
})

it('round-trips a share link and rejects a damaged one', () => {
  const decoded = decodeSheet(encodeSheet({ ...details, scenes: [], cast_members: [] }))
  expect(decoded).toMatchObject(details)
  expect(decodeSheet('garbage')).toBeNull()
})
