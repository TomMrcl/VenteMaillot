import { useState, useEffect } from 'react'

export function useFakeLoad(ms = 650) {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), ms); return () => clearTimeout(t) }, [])
  return loading
}
