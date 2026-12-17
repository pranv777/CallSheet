import { useEffect, useState } from 'react'
import Dashboard from './components/Dashboard'
import Editor from './components/Editor'
import PublicView from './components/PublicView'

export default function App() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const onHash = () => setHash(location.hash)
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const [, page, id] = hash.split('/')
  return (
    <main className="mx-auto max-w-3xl p-4 sm:p-8">
      {page === 'view' ? <PublicView token={id} /> : page === 'edit' ? <Editor key={id} id={id} /> : <Dashboard />}
    </main>
  )
}
