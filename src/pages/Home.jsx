import { useNavigate } from 'react-router-dom'
import { useOrg } from '../App'

function BigCard({ onClick, accent, children }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex flex-col items-center justify-center gap-5 rounded-3xl border-2 p-10 transition-all active:scale-[0.98] no-select"
      style={{ borderColor: accent + '40', backgroundColor: accent + '0d' }}
      onPointerEnter={e => { e.currentTarget.style.backgroundColor = accent + '20'; e.currentTarget.style.borderColor = accent + '80' }}
      onPointerLeave={e => { e.currentTarget.style.backgroundColor = accent + '0d'; e.currentTarget.style.borderColor = accent + '40' }}
    >
      {children}
    </button>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const org      = useOrg()
  const accent   = org?.primary_color || '#6366f1'

  return (
    <div className="min-h-screen bg-[#080f1d] flex flex-col items-center justify-center px-10 py-12">
      {/* Org header */}
      <div className="text-center mb-14">
        {org?.logo_url ? (
          <img src={org.logo_url} alt="" className="w-20 h-20 mx-auto rounded-2xl object-cover mb-5" />
        ) : (
          <div className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-5"
               style={{ backgroundColor: accent }}>
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
          </div>
        )}
        <h1 className="text-4xl font-bold text-white tracking-tight">{org?.name}</h1>
        <p className="text-gray-400 text-xl mt-2">Welcome — how can we help you today?</p>
      </div>

      {/* Three main actions */}
      <div className="w-full max-w-2xl flex flex-col gap-5">
        {/* Walk In */}
        <BigCard onClick={() => navigate('/walkin')} accent={accent}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: accent + '25' }}>
            <svg className="w-9 h-9" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white">Walk In</p>
            <p className="text-gray-400 text-lg mt-1">No appointment — join the queue</p>
          </div>
        </BigCard>

        {/* I Have an Appointment */}
        <BigCard onClick={() => navigate('/checkin')} accent={accent}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: accent + '25' }}>
            <svg className="w-9 h-9" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white">I Have an Appointment</p>
            <p className="text-gray-400 text-lg mt-1">Check in with your phone number</p>
          </div>
        </BigCard>

        {/* Schedule a Visit */}
        <BigCard onClick={() => navigate('/schedule')} accent={accent}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: accent + '25' }}>
            <svg className="w-9 h-9" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white">Schedule a Visit</p>
            <p className="text-gray-400 text-lg mt-1">Book your next appointment</p>
          </div>
        </BigCard>
      </div>
    </div>
  )
}
