import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Clock, Send } from 'lucide-react'
import { useData } from '../context/DataContext'
import { subjectStyles } from '../utils/subjects'
import { buildAttempt, formatTime, prepareQuestions } from '../utils/exam'

const levelColor = {
  Basic: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  Medium: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
  Advanced: 'bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300',
}

const Exam = () => {
  const { id } = useParams()
  const { exams, saveAttempt, playerName, setPlayerName } = useData()
  const navigate = useNavigate()
  const exam = exams.find((e) => e.id === id)

  const [phase, setPhase] = useState('intro')
  const [name, setName] = useState(playerName)
  const [nameError, setNameError] = useState('')
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [current, setCurrent] = useState(0)
  const [deadline, setDeadline] = useState(0)
  const [now, setNow] = useState(Date.now())
  const finished = useRef(false)

  const running = phase === 'running'
  const timeLeft = Math.max(0, Math.ceil((deadline - now) / 1000))

  // Tick the clock while the exam is running.
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(t)
  }, [running])

  // Auto-submit when the time is over.
  useEffect(() => {
    if (running && timeLeft === 0) finish(true)
  })

  // Warn before closing or refreshing the tab during an exam.
  useEffect(() => {
    if (!running) return
    const warn = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [running])

  if (!exam) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Exam not found</h1>
        <Link to="/exams" className="btn-primary mt-6">Back to exams</Link>
      </div>
    )
  }

  const { icon: Icon, gradient } = subjectStyles[exam.id]

  const start = (e) => {
    e.preventDefault()
    if (name.trim().length < 2) return setNameError('Enter your name (at least 2 characters).')
    setPlayerName(name.trim())
    const qs = prepareQuestions(exam)
    const t = Date.now()
    setQuestions(qs)
    setAnswers(Array(qs.length).fill(null))
    setCurrent(0)
    setNow(t)
    setDeadline(t + exam.duration * 60000)
    finished.current = false
    setPhase('running')
  }

  const select = (i) => setAnswers((a) => a.map((v, idx) => (idx === current ? (v === i ? null : i) : v)))

  const finish = (auto = false) => {
    if (finished.current) return
    const unanswered = answers.filter((a) => a === null).length
    if (!auto && unanswered > 0 && !window.confirm(`You have ${unanswered} unanswered ${unanswered === 1 ? 'question' : 'questions'}. Submit anyway?`)) return
    finished.current = true
    const startedAt = deadline - exam.duration * 60000
    const taken = Math.min(exam.duration * 60, Math.round((Date.now() - startedAt) / 1000))
    const attempt = buildAttempt(exam, questions, answers, name.trim(), taken)
    saveAttempt(attempt)
    navigate(`/result/${attempt.id}`, { replace: true })
  }

  if (!running) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="card overflow-hidden">
          <div className={`flex items-center gap-4 bg-gradient-to-br ${gradient} p-6 text-white`}>
            <Icon size={44} strokeWidth={1.4} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide opacity-80">{exam.category}</p>
              <h1 className="text-3xl font-bold">{exam.title} exam</h1>
            </div>
          </div>
          <form onSubmit={start} noValidate className="space-y-5 p-6">
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>{exam.questions.length} multiple-choice questions, from Basic to Advanced.</li>
              <li>You have {exam.duration} minutes. The exam submits itself when time is up.</li>
              <li>You can move between questions, change answers and submit early.</li>
              <li>Questions and options are shuffled every attempt.</li>
            </ul>
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Your name (shown on the leaderboard)</label>
              <input id="name" value={name} onChange={(e) => { setName(e.target.value); setNameError('') }} className="input" autoComplete="name" />
              {nameError && <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{nameError}</p>}
            </div>
            <div className="flex gap-3">
              <button type="submit" className="btn-primary">Start exam</button>
              <Link to="/exams" className="btn-outline">Back</Link>
            </div>
          </form>
        </div>
      </div>
    )
  }

  const q = questions[current]
  const answered = answers.filter((a) => a !== null).length
  const low = timeLeft <= 60

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{exam.title} exam</h1>
          <p className="text-sm text-zinc-500">{answered} of {questions.length} answered</p>
        </div>
        <div className={`flex items-center gap-2 rounded-lg px-4 py-2 font-display text-xl font-extrabold tabular-nums ${low ? 'bg-red-600 text-white' : 'bg-zinc-900 text-white dark:bg-zinc-800'}`} role="timer" aria-label="Time left">
          <Clock size={18} /> {formatTime(timeLeft)}
        </div>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2" aria-live="polite">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-zinc-500">Question {current + 1} of {questions.length}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${levelColor[q.level]}`}>{q.level}</span>
          </div>
          <h2 className="mt-3 text-xl font-bold leading-snug">{q.q}</h2>

          <div className="mt-5 space-y-3" role="group" aria-label="Answer options">
            {q.options.map((opt, i) => {
              const picked = answers[current] === i
              return (
                <button key={opt} onClick={() => select(i)} aria-pressed={picked}
                  className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border p-3 text-left text-sm transition ${
                    picked ? 'border-blue-600 bg-blue-600/10 ring-1 ring-blue-600' : 'border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800'
                  }`}>
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold ${picked ? 'border-blue-600 bg-blue-600 text-white' : 'border-zinc-400'}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="break-words pt-0.5">{opt}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-3 text-xs text-zinc-500">Click the selected option again to clear your answer.</p>

          <div className="mt-6 flex justify-between gap-3">
            <button onClick={() => setCurrent((c) => c - 1)} disabled={current === 0} className="btn-outline"><ChevronLeft size={16} /> Previous</button>
            {current < questions.length - 1 ? (
              <button onClick={() => setCurrent((c) => c + 1)} className="btn-primary">Next <ChevronRight size={16} /></button>
            ) : (
              <button onClick={() => finish(false)} className="btn-primary"><Send size={16} /> Submit exam</button>
            )}
          </div>
        </section>

        <aside className="card h-fit p-5 lg:sticky lg:top-24">
          <p className="font-semibold">Question navigator</p>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {questions.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} aria-label={`Go to question ${i + 1}`} aria-current={i === current}
                className={`cursor-pointer rounded-lg border py-2 text-sm font-semibold transition ${
                  i === current ? 'border-blue-600 bg-blue-600 text-white'
                  : answers[i] !== null ? 'border-blue-600 bg-blue-600/15'
                  : 'border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800'
                }`}>
                {i + 1}
              </button>
            ))}
          </div>
          <ul className="mt-4 space-y-1 text-xs text-zinc-500">
            <li><span className="mr-2 inline-block h-3 w-3 rounded bg-blue-600 align-middle" />Current</li>
            <li><span className="mr-2 inline-block h-3 w-3 rounded border border-blue-600 bg-blue-600/15 align-middle" />Answered</li>
            <li><span className="mr-2 inline-block h-3 w-3 rounded border border-zinc-400 align-middle" />Not answered</li>
          </ul>
          <button onClick={() => finish(false)} className="btn-primary mt-5 w-full"><Send size={16} /> Submit exam</button>
        </aside>
      </div>
    </div>
  )
}

export default Exam
