import { NavLink, useNavigate } from 'react-router-dom'
import { ChevronDown, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'

// tabs for each role (we build these pages one by one later)
const linksByRole = {
  patient: [
    { to: '/patient', label: 'Home', end: true },
    { to: '/patient/appointments', label: 'Appointments' },
    { to: '/patient/prescriptions', label: 'Prescriptions' },
    { to: '/patient/profile', label: 'Profile' },
  ],
  doctor: [
    { to: '/doctor', label: 'Dashboard', end: true },
    { to: '/doctor/next-up', label: 'Next Up' },
    { to: '/doctor/appointments', label: 'Appointments' },
    { to: '/doctor/patients', label: 'Patients' },
  ],
  pharmacist: [{ to: '/pharmacy', label: 'Prescriptions', end: true }],
  admin: [
    { to: '/admin', label: 'Dashboard', end: true },
    { to: '/admin/doctors', label: 'Doctors' },
    { to: '/admin/pharmacists', label: 'Pharmacists' },
  ],
}

const tabClass = ({ isActive }) => `mv-tab ${isActive ? 'mv-tab-active' : ''}`

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const links = linksByRole[user.role] || []

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="mv-nav">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div className="py-3">
          <Logo />
        </div>

        {/* tabs (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={tabClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* profile menu */}
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="flex items-center gap-2 cursor-pointer">
            <div className="mv-icon-circle" style={{ width: '2.5rem', height: '2.5rem' }}>
              <span className="font-bold">{user.name?.charAt(0).toUpperCase()}</span>
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-[#BE2D54] capitalize">{user.role}</p>
            </div>
            <ChevronDown size={16} />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box shadow-lg border border-base-300 w-48 mt-2 z-10 p-2"
          >
            <li>
              <button onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* tabs (mobile): scrollable row under the logo */}
      <div className="md:hidden flex gap-6 overflow-x-auto px-6 border-t border-base-300">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={tabClass}>
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}