import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, X, Minus } from 'lucide-react'
import { useData } from '../context/DataContext'
import { formatTime, passMark } from '../utils/exam'
import { levels } from '../utils/subjects'

const C = 2 * Math.PI * 52

const Result = () => {
  const { id } = useParams()
  const { attempts } = useData()
  const a = attempts.find((x) => x.id === id)

  if (!a) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Result not found</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">Results are saved in the browser you took the exam with.</p>
        <Link to="/exams" className="btn-primary mt-6">Browse exams</Link>
      </div>
    )
  }

  const passed = a.percent >= passMark
  const grade = a.percent >= 80 ? 'Excellent work' : a.percent >= 60 ? 'Good job' : passed ? 'You passed' : 'Keep practising'

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <div className="relative h-36 w-36 shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-zinc-200 dark:stroke-zinc-800" />
              <motion.circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" strokeLinecap="round"
                className={passed ? 'stroke-emerald-500' : 'stroke-red-500'}
                strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - a.percent / 100) }} transition={{ duration: 1 }} />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="font-display text-3xl font-extrabold">{a.percent}%</p>
                <p className="text-xs text-zinc-500">{a.correct} / {a.total}</p>
              </div>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <p className="text-sm text-zinc-500">{a.examTitle} exam · {a.name}</p>
            <h1 className="text-3xl font-bold">{grade}</h1>
            <p className={`mt-1 font-semibold ${passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {passed ? 'Passed' : 'Not passed'} (pass mark {passMark}%)
            </p>
            <p className="mt-1 text-sm text-zinc-500">Time taken: {formatTime(a.timeTaken)}</p>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
          {[['Correct', a.correct, 'text-emerald-700 dark:text-emerald-400'], ['Wrong', a.wrong, 'text-red-600 dark:text-red-400'], ['Skipped', a.unanswered, 'text-zinc-500']].map(([label, value, color]) => (
            <div key={label} className="rounded-lg bg-zinc-100 p-3 dark:bg-zinc-800">
              <dt className="text-xs text-zinc-500">{label}</dt>
              <dd className={`font-display text-2xl font-extrabold ${color}`}>{value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-8 text-lg font-bold">Score by level</h2>
        <ul className="mt-3 space-y-3">
          {levels.map((l) => {
            const s = a.levels[l]
            const pct = s.total ? (s.correct / s.total) * 100 : 0
            return (
              <li key={l}>
                <div className="mb-1 flex justify-between text-sm"><span>{l}</span><span className="font-semibold">{s.correct} / {s.total}</span></div>
                <div className="h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <motion.div className="h-full rounded-full bg-blue-600" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }} />
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={`/exam/${a.examId}`} className="btn-primary">Try again</Link>
          <Link to="/exams" className="btn-outline">All exams</Link>
          <Link to="/leaderboard" className="btn-outline">Leaderboard</Link>
        </div>
      </div>

      <h2 className="mb-4 mt-10 text-2xl font-bold">Answer review</h2>
      <ol className="space-y-4">
        {a.review.map((r, i) => {
          const skipped = r.chosen === null
          const right = r.chosen === r.correct
          return (
            <li key={i} className="card p-5">
              <div className="flex items-start gap-3">
                <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${skipped ? 'bg-zinc-400' : right ? 'bg-emerald-600' : 'bg-red-600'}`}>
                  {skipped ? <Minus size={14} /> : right ? <Check size={14} /> : <X size={14} />}
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Question {i + 1} · {r.level}</p>
                  <p className="font-semibold">{r.q}</p>
                  <p className="mt-2 text-sm">
                    <span className="text-zinc-500">Your answer: </span>
                    <span className={skipped ? 'text-zinc-500' : right ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>
                      {skipped ? 'Not answered' : r.options[r.chosen]}
                    </span>
                  </p>
                  {!right && (
                    <p className="text-sm"><span className="text-zinc-500">Correct answer: </span><span className="font-semibold text-emerald-700 dark:text-emerald-400">{r.options[r.correct]}</span></p>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default Result
