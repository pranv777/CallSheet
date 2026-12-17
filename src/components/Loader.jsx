import { useCallback, useEffect, useState } from 'react'

export default function Loader({ load, children }) {
  const [state, setState] = useState({ loading: true })
  const fetchData = useCallback(() => {
    setState({ loading: true })
    load().then((data) => setState({ data }), (e) => setState({ error: e.message }))
  }, [load])
  useEffect(fetchData, [fetchData])
  if (state.loading) return <p role="status" className="p-6">Loading…</p>
  if (state.error) return (
    <div role="alert" className="p-6 text-red-700">
      <p>Could not load: {state.error}</p>
      <button className="btn mt-2" onClick={fetchData}>Try again</button>
    </div>
  )
  return children(state.data)
}
