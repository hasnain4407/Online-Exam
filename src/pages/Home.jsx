import { Link } from 'react-router-dom'
import { ArrowRight, ListChecks, Timer, BarChart3, Shuffle } from 'lucide-react'
import { motion } from 'framer-motion'
import ExamCard from '../components/ExamCard'
import Reveal from '../components/Reveal'
import { useData } from '../context/DataContext'

const steps = [
  { icon: ListChecks, title: 'Pick an exam', text: 'Choose a subject, from HTML and CSS to Math and History.' },
  { icon: Timer, title: 'Beat the timer', text: 'Answer multiple-choice questions before time runs out.' },
  { icon: BarChart3, title: 'See your result', text: 'Get your score, level-wise breakdown and answer review.' },
]

const Home = () => {
  const { exams } = useData()
  const total = exams.reduce((n, e) => n + e.questions.length, 0)

  return (
    <>
      <section className="bg-zinc-950 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:py-24 lg:grid-cols-5 lg:items-center">
          <motion.div className="lg:col-span-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Practise under pressure.
              <br />
              <span className="text-blue-400">Know where you stand.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-zinc-300">
              Timed MCQ exams on web development and school subjects. Every exam starts easy and ends advanced.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/exams" className="btn-primary !bg-yellow-400 !text-zinc-900 hover:!bg-yellow-300">Start an exam</Link>
              <Link to="/leaderboard" className="btn-outline !border-zinc-600 text-white hover:!bg-zinc-800">View leaderboard</Link>
            </div>
          </motion.div>

          <motion.div className="lg:col-span-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
            <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-400">What you get</p>
              <p className="font-display mt-1 text-3xl font-extrabold">{exams.length} exams · {total} questions</p>
              <ol className="mt-5 space-y-3">
                {[['Basic', 'Core ideas and definitions', 'w-1/3'], ['Medium', 'Applying what you know', 'w-2/3'], ['Advanced', 'Tricky, real-world questions', 'w-full']].map(([name, text, w]) => (
                  <li key={name}>
                    <div className="flex justify-between text-sm"><span className="font-semibold">{name}</span><span className="text-zinc-400">{text}</span></div>
                    <div className="mt-1.5 h-2 rounded-full bg-zinc-800"><div className={`h-2 rounded-full bg-blue-500 ${w}`} /></div>
                  </li>
                ))}
              </ol>
              <p className="mt-5 flex items-center gap-2 text-sm text-zinc-300"><Shuffle size={15} /> Questions and options are shuffled every attempt.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-bold">Available exams</h2>
          <Link to="/exams" className="flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300">
            See all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {exams.slice(0, 6).map((e) => <ExamCard key={e.id} exam={e} />)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold">How it works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.12} className="card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600/10 text-blue-700 dark:text-blue-300"><Icon size={20} /></span>
              <p className="mt-3 font-semibold">{i + 1}. {title}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Reveal className="mx-auto mt-16 max-w-6xl px-4">
        <div className="rounded-xl bg-blue-600 p-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Ready to test yourself?</h2>
            <p className="mt-1 text-blue-100">It takes 10 minutes. Your best score goes on the leaderboard.</p>
          </div>
          <Link to="/exams" className="btn-outline mt-5 !border-white !text-white hover:!bg-white/10 md:mt-0">Choose an exam</Link>
        </div>
      </Reveal>
    </>
  )
}

export default Home
