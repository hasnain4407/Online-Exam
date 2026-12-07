import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { GraduationCap, Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/', label: 'Home' },
  { to: '/exams', label: 'Exams' },
  { to: '/history', label: 'History' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/about', label: 'About' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-blue-600/10 text-blue-700 dark:text-blue-300' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" onClick={() => setOpen(false)} className="font-display flex items-center gap-2 text-xl font-extrabold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white"><GraduationCap size={18} /></span>
          Testora
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>{l.label}</NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Link to="/exams" className="btn-primary !py-2">Start an exam</Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
            className="cursor-pointer rounded-lg p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="space-y-1 border-t border-zinc-200 px-4 py-3 md:hidden dark:border-zinc-800">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)} className={(s) => `block ${linkClass(s)}`}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/exams" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">Start an exam</Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
