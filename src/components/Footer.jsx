import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react'

const social = [
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
]

const Footer = () => (
  <footer className="mt-16 border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
      <div>
        <p className="font-display text-xl font-extrabold">Testora</p>
        <p className="mt-2 max-w-xs text-sm text-zinc-600 dark:text-zinc-400">
          Timed practice exams from basic to advanced. Answer, submit and see your score straight away.
        </p>
      </div>

      <div>
        <p className="font-semibold">Quick links</p>
        <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li><Link to="/exams" className="hover:text-blue-600">All exams</Link></li>
          <li><Link to="/leaderboard" className="hover:text-blue-600">Leaderboard</Link></li>
          <li><Link to="/history" className="hover:text-blue-600">My history</Link></li>
          <li><Link to="/about" className="hover:text-blue-600">About and contact</Link></li>
        </ul>
      </div>

      <div>
        <p className="font-semibold">Contact</p>
        <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li><a href="tel:+923107729503" className="flex items-center gap-2 hover:text-blue-600"><Phone size={15} /> 0310-0000000</a></li>
          <li><a href="mailto:gcsrwp4407@gmail.com" className="flex items-center gap-2 break-all hover:text-blue-600"><Mail size={15} className="shrink-0" /> gcsrwp4407@gmail.com</a></li>
          <li className="flex items-center gap-2"><MapPin size={15} /> Pakistan</li>
        </ul>
        <div className="mt-4 flex gap-2">
          {social.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
              className="rounded-lg border border-zinc-300 p-2 transition hover:border-blue-600 hover:text-blue-600 dark:border-zinc-700">
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </div>
    <div className="border-t border-zinc-200 py-4 text-center text-xs text-zinc-500 dark:border-zinc-800">
      © {new Date().getFullYear()} Testora. Student project built with React and Tailwind CSS.
    </div>
  </footer>
)

export default Footer
