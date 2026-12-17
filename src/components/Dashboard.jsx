import Loader from './Loader'
import RecordForm from './RecordForm'
import { listSheets, insertRow } from '../lib/api'
import { SHEET_FIELDS, formatDate } from '../lib/utils'

async function create(values) {
  const row = await insertRow('call_sheets', values)
  location.hash = `#/edit/${row.id}`
}

export default function Dashboard() {
  return (
    <div className="space-y-5">
      <section className="panel">
        <h2 className="heading">New call sheet</h2>
        <RecordForm fields={SHEET_FIELDS} submitLabel="Create call sheet" onSubmit={create} />
      </section>
      <section className="panel">
        <h2 className="heading">Your call sheets</h2>
        <p className="mb-2 text-sm text-slate-600">Saved in this browser only. Clearing site data deletes them.</p>
        <Loader load={listSheets}>
          {(sheets) => sheets.length ? (
            <ul className="divide-y divide-slate-200">
              {sheets.map((s) => (
                <li key={s.id}>
                  <a className="block py-3 hover:underline" href={`#/edit/${s.id}`}>
                    <b>{formatDate(s.shoot_date)}</b>, {s.location}
                  </a>
                </li>
              ))}
            </ul>
          ) : <p className="text-slate-600">No call sheets yet. Create one above.</p>}
        </Loader>
      </section>
    </div>
  )
}
