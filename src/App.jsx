import { useState, useEffect, useCallback, useRef, createContext, useContext } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { supabase } from './lib/supabase'
import Home      from './pages/Home'
import WalkIn    from './pages/WalkIn'
import CheckIn   from './pages/CheckIn'
import Schedule  from './pages/Schedule'
import Done      from './pages/Done'

const INACTIVITY_MS = 40000 // 40 s

// ── Org context ────────────────────────────────────────────────────────────────
export const OrgContext = createContext(null)
export function useOrg() { return useContext(OrgContext) }

// ── Inactivity context ─────────────────────────────────────────────────────────
export const InactivityContext = createContext(() => {})
export function useResetInactivity() { return useContext(InactivityContext) }

function KioskShell() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const timerRef  = useRef(null)

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      // Don't redirect if already home
      if (location.pathname !== '/') navigate('/', { replace: true })
    }, INACTIVITY_MS)
  }, [navigate, location.pathname])

  // Re-arm on every navigation or pointer event
  useEffect(() => { resetTimer() }, [location.pathname])
  useEffect(() => () => clearTimeout(timerRef.current), [])

  return (
    <InactivityContext.Provider value={resetTimer}>
      <div
        className="min-h-screen"
        onPointerMove={resetTimer}
        onPointerDown={resetTimer}
      >
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/walkin"   element={<WalkIn />} />
          <Route path="/checkin"  element={<CheckIn />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/done"     element={<Done />} />
        </Routes>
      </div>
    </InactivityContext.Provider>
  )
}

export default function App() {
  const [org, setOrg]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState('')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const slug   = params.get('org') || params.get('slug')
    if (!slug) {
      setError('No organization specified. Add ?org=your-slug to the URL.')
      setLoading(false)
      return
    }
    supabase
      .from('orgs')
      .select('id, name, slug, primary_color, logo_url')
      .eq('slug', slug)
      .single()
      .then(({ data, error: err }) => {
        if (err || !data) setError('Organization not found.')
        else setOrg(data)
        setLoading(false)
      })
  }, [])

  const accent = org?.primary_color || '#6366f1'

  if (loading) return (
    <div className="min-h-screen bg-[#080f1d] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin"
           style={{ borderColor: accent, borderTopColor: 'transparent' }} />
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-[#080f1d] flex items-center justify-center px-8">
      <p className="text-gray-400 text-2xl text-center">{error}</p>
    </div>
  )

  return (
    <OrgContext.Provider value={org}>
      <BrowserRouter>
        <KioskShell />
      </BrowserRouter>
    </OrgContext.Provider>
  )
}
