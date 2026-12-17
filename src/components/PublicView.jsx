import CallSheetView from './CallSheetView'
import { decodeSheet } from '../lib/share'

export default function PublicView({ token }) {
  const sheet = decodeSheet(token ?? '')
  if (!sheet) return <p role="alert">This link is incomplete or damaged. Ask the sender to copy it again.</p>
  return (
    <>
      <button className="btn-primary no-print mb-4" onClick={() => window.print()}>Print / Save as PDF</button>
      <CallSheetView sheet={sheet} />
    </>
  )
}
