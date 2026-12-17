import { useState } from 'react'
import RecordForm from './RecordForm'
import { insertRow, updateRow, deleteRow } from '../lib/api'
import { formatTime } from '../lib/utils'

export default function ItemManager({ title, noun, table, sheetId, fields, sort, initialItems }) {
  const [items, setItems] = useState(initialItems)
  const [editing, setEditing] = useState(null)
  const [confirming, setConfirming] = useState(null)
  const [error, setError] = useState('')
  const [first, second, time] = fields

  async function add(values) {
    const row = await insertRow(table, { ...values, call_sheet_id: sheetId })
    setItems((list) => [...list, row])
  }
  async function save(values) {
    const row = await updateRow(table, editing, values)
    setItems((list) => list.map((i) => (i.id === row.id ? row : i)))
    setEditing(null)
  }
  async function remove(id) {
    setError('')
    try {
      await deleteRow(table, id)
      setItems((list) => list.filter((i) => i.id !== id))
    } catch (err) {
      setError(`Could not delete: ${err.message}`)
    }
    setConfirming(null)
  }

  return (
    <section className="panel" aria-label={title}>
      <h2 className="heading">{title}</h2>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {!items.length && <p className="text-slate-600">No {noun}s yet. Add the first one below.</p>}
      <ul className="divide-y divide-slate-200">
        {sort(items).map((item) => (
          <li key={item.id} className="py-3">
            {editing === item.id ? (
              <RecordForm fields={fields} initial={item} submitLabel="Save changes" onSubmit={save} onCancel={() => setEditing(null)} />
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="time">{formatTime(item[time.name])}</span>
                <span className="min-w-0 flex-1 break-words"><b>{item[first.name]}</b> {item[second.name]}</span>
                <button className="btn" onClick={() => setEditing(item.id)} aria-label={`Edit ${item[first.name]}`}>Edit</button>
                {confirming === item.id ? (
                  <button className="btn text-red-700" onClick={() => remove(item.id)}>Confirm delete</button>
                ) : (
                  <button className="btn" onClick={() => setConfirming(item.id)} aria-label={`Delete ${item[first.name]}`}>Delete</button>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
      <h3 className="my-3 font-semibold">Add {noun}</h3>
      <RecordForm fields={fields} submitLabel={`Add ${noun}`} onSubmit={add} />
    </section>
  )
}
