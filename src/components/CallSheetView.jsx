import { sortScenes, sortCast, formatTime, formatDate } from '../lib/utils'

function Schedule({ title, rows, empty }) {
  return (
    <section className="mt-8">
      <h2 className="heading border-b-2 border-slate-900 pb-1">{title}</h2>
      {!rows.length && <p className="py-3 text-slate-600">{empty}</p>}
      <ul>
        {rows.map((r) => (
          <li key={r.id} className="flex break-inside-avoid gap-4 border-b border-slate-200 py-3">
            <span className="time">{formatTime(r.time)}</span>
            <div className="min-w-0 break-words"><p className="font-semibold">{r.main}</p><p className="text-slate-600">{r.sub}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function CallSheetView({ sheet }) {
  return (
    <article className="sheet">
      <header className="flex flex-col gap-4 border-b-4 border-slate-900 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 break-words">
          <h1 className="font-display text-3xl font-bold">Call sheet</h1>
          <p className="mt-2 text-lg font-semibold">{formatDate(sheet.shoot_date)}</p>
          <p className="text-lg">{sheet.location}</p>
        </div>
        <div className="bg-amber-300 px-5 py-3 text-center">
          <p className="font-medium">General call</p>
          <p className="font-display text-6xl font-bold tabular-nums">{formatTime(sheet.call_time)}</p>
        </div>
      </header>
      <Schedule title="Scenes" empty="No scenes scheduled."
        rows={sortScenes(sheet.scenes).map((s) => ({ id: s.id, time: s.scheduled_time, main: `Scene ${s.scene_number}`, sub: s.description }))} />
      <Schedule title="Cast" empty="No cast called."
        rows={sortCast(sheet.cast_members).map((c) => ({ id: c.id, time: c.call_time, main: c.name, sub: c.character_name }))} />
    </article>
  )
}
