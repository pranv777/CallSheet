import { useCallback, useState } from 'react'
import Loader from './Loader'
import RecordForm from './RecordForm'
import ItemManager from './ItemManager'
import CallSheetView from './CallSheetView'
import { encodeSheet } from '../lib/share'
import { getSheet, updateRow, deleteRow } from '../lib/api'
import { SHEET_FIELDS, SCENE_FIELDS, CAST_FIELDS, sortScenes, sortCast } from '../lib/utils'

function Workspace({ initial }) {
  const [sheet, setSheet] = useState(initial)
  const [preview, setPreview] = useState(null)
  const [message, setMessage] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [link, setLink] = useState('')

  async function change(values) {
    const row = await updateRow('call_sheets', sheet.id, values)
    setSheet((s) => ({ ...s, ...row }))
  }
  const attempt = (fn) => async () => {
    setMessage('')
    try { await fn() } catch (e) { setMessage(e.message) }
  }

  return (
    <>
      <div className="no-print mb-4 flex flex-wrap gap-2">
        <a className="btn" href="#/">All call sheets</a>
        <button className="btn" onClick={attempt(async () => {
          if (preview) return setPreview(null)
          const fresh = await getSheet(sheet.id)
          setSheet(fresh)
          setPreview(fresh)
        })}>
          {preview ? 'Back to editing' : 'Preview'}
        </button>
        {preview && <button className="btn" onClick={() => window.print()}>Print / Save as PDF</button>}
        <button className="btn-primary" onClick={attempt(async () => {
          const url = `${location.origin}${location.pathname}#/view/${encodeSheet(await getSheet(sheet.id))}`
          setLink(url)
          await navigator.clipboard?.writeText(url).then(() => setMessage('Link copied'), () => {})
        })}>
          Get share link
        </button>
      </div>
      {message && <p role="status" className="no-print mb-3">{message}</p>}
      {link && (
        <label className="no-print panel mb-4 block text-sm">
          Share link. It shows the sheet as it is now, so get a new link after any change.
          <input className="field" readOnly value={link} onFocus={(e) => e.target.select()} />
        </label>
      )}
      {preview ? <CallSheetView sheet={preview} /> : (
        <div className="space-y-5">
          <section className="panel">
            <h2 className="heading">Shoot details</h2>
            <RecordForm fields={SHEET_FIELDS} initial={sheet} submitLabel="Save details" onSubmit={change} />
          </section>
          <ItemManager title="Scenes" noun="scene" table="scenes" sheetId={sheet.id} fields={SCENE_FIELDS} sort={sortScenes} initialItems={sheet.scenes} />
          <ItemManager title="Cast" noun="cast member" table="cast_members" sheetId={sheet.id} fields={CAST_FIELDS} sort={sortCast} initialItems={sheet.cast_members} />
          <button className="btn text-red-700" onClick={attempt(async () => {
            if (!confirming) return setConfirming(true)
            await deleteRow('call_sheets', sheet.id)
            location.hash = '#/'
          })}>{confirming ? 'Confirm: delete this call sheet' : 'Delete call sheet'}</button>
        </div>
      )}
    </>
  )
}

export default function Editor({ id }) {
  const load = useCallback(() => getSheet(id), [id])
  // Remount after a reload so child state matches the database
  return <Loader load={load}>{(sheet) => <Workspace key={sheet.id} initial={sheet} />}</Loader>
}
