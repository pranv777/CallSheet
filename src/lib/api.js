// Browser storage, kept behind an async API so the components stay storage-agnostic
const KEY = 'call-sheets'
const LIST = { scenes: 'scenes', cast_members: 'cast_members' }

function read() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (!Array.isArray(data)) throw new Error()
    return data
  } catch {
    // Throwing (not returning []) stops a later save from overwriting the stored data
    throw new Error('Saved data in this browser cannot be read')
  }
}
function write(sheets) {
  try {
    localStorage.setItem(KEY, JSON.stringify(sheets))
  } catch {
    throw new Error('Browser storage is full or blocked')
  }
}
function locate(sheets, table, id) {
  if (table === 'call_sheets') {
    const i = sheets.findIndex((s) => s.id === id)
    if (i >= 0) return [sheets, i]
  } else {
    for (const s of sheets) {
      const i = s[LIST[table]].findIndex((r) => r.id === id)
      if (i >= 0) return [s[LIST[table]], i]
    }
  }
  throw new Error('This record no longer exists')
}
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

export async function listSheets() {
  return read().sort((a, b) => a.shoot_date.localeCompare(b.shoot_date))
}
export async function getSheet(id) {
  const sheets = read()
  const [list, i] = locate(sheets, 'call_sheets', id)
  return list[i]
}
export async function insertRow(table, values) {
  const sheets = read()
  const row = { ...values, id: newId() }
  if (table === 'call_sheets') sheets.push({ ...row, scenes: [], cast_members: [] })
  else {
    const [list, i] = locate(sheets, 'call_sheets', values.call_sheet_id)
    list[i][LIST[table]].push(row)
  }
  write(sheets)
  return row
}
export async function updateRow(table, id, values) {
  const sheets = read()
  const [list, i] = locate(sheets, table, id)
  list[i] = { ...list[i], ...values }
  write(sheets)
  return list[i]
}
export async function deleteRow(table, id) {
  const sheets = read()
  const [list, i] = locate(sheets, table, id)
  const [row] = list.splice(i, 1)
  write(sheets)
  return row
}
