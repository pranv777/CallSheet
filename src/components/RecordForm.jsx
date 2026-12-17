import { useState } from 'react'
import { validate, formatTime } from '../lib/utils'

export default function RecordForm({ fields, initial = {}, submitLabel, onSubmit, onCancel }) {
  const start = () => Object.fromEntries(fields.map((f) => {
    const v = initial[f.name] ?? ''
    return [f.name, f.type === 'time' ? formatTime(v) : v]
  }))
  const [values, setValues] = useState(start)
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const found = validate(fields, values)
    setErrors(found)
    setFailure('')
    if (Object.keys(found).length) return
    setBusy(true)
    try {
      await onSubmit(Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])))
      if (!initial.id) setValues(start())
    } catch (err) {
      setFailure(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-3 sm:grid-cols-3">
      {fields.map((f) => (
        <label key={f.name} className="text-sm font-medium">
          {f.label}
          <input className="field" type={f.type ?? 'text'} maxLength={f.maxLength} value={values[f.name]}
            aria-invalid={!!errors[f.name]} required
            onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
          {errors[f.name] && <span className="text-red-700">{errors[f.name]}</span>}
        </label>
      ))}
      {failure && <p role="alert" className="text-red-700 sm:col-span-3">Could not save: {failure}</p>}
      <div className="flex gap-2 sm:col-span-3">
        <button className="btn-primary" disabled={busy}>{busy ? 'Saving…' : submitLabel}</button>
        {onCancel && <button type="button" className="btn" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
