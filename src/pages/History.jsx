import { Link } from 'react-router-dom'
import { History as HistoryIcon, Trash2 } from 'lucide-react'
import { useData } from '../context/DataContext'
import { formatTime, passMark } from '../utils/exam'

const History = () => {
  const { attempts, deleteAttempt, clearAttempts } = useData()

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Exam history</h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">Every exam you took on this device.</p>
        </div>
        {attempts.length > 0 && (
          <button onClick={() => window.confirm('Delete all history?') && clearAttempts()} className="btn-outline">Clear all</button>
        )}
      </div>

      {attempts.length === 0 ? (
        <div className="card mt-6 py-16 text-center">
          <HistoryIcon size={40} className="mx-auto text-zinc-400" />
          <p className="mt-3 font-semibold">No exams taken yet</p>
          <p className="text-sm text-zinc-500">Your results will appear here after your first exam.</p>
          <Link to="/exams" className="btn-primary mt-5">Start an exam</Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {attempts.map((a) => (
            <li key={a.id} className="card flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="text-lg font-bold">{a.examTitle}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {new Date(a.date).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })} · {a.name} · {formatTime(a.timeTaken)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-xl font-extrabold">{a.percent}%</span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${a.percent >= passMark ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300'}`}>
                  {a.percent >= passMark ? 'Passed' : 'Failed'}
                </span>
                <Link to={`/result/${a.id}`} className="btn-outline !px-3 !py-1.5">View</Link>
                <button onClick={() => deleteAttempt(a.id)} aria-label="Delete this result" className="cursor-pointer rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default History
