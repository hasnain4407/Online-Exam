import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, ListChecks, Signal, Trophy } from 'lucide-react'
import { subjectStyles } from '../utils/subjects'
import { useData } from '../context/DataContext'

const ExamCard = ({ exam }) => {
  const { bestFor } = useData()
  const { icon: Icon, gradient } = subjectStyles[exam.id]
  const best = bestFor(exam.id)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="card group flex flex-col overflow-hidden"
    >
      <div className={`relative flex h-28 items-end bg-gradient-to-br ${gradient} p-4 text-white`}>
        <Icon size={84} strokeWidth={1.1} className="absolute -right-2 -top-2 opacity-25 transition duration-500 group-hover:scale-110" />
        <h3 className="font-display relative text-2xl font-extrabold">{exam.title}</h3>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">{exam.category}</p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{exam.description}</p>

        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <li className="flex items-center gap-2"><Clock size={15} /> {exam.duration} minutes</li>
          <li className="flex items-center gap-2"><ListChecks size={15} /> {exam.questions.length} questions</li>
          <li className="col-span-2 flex items-center gap-2"><Signal size={15} /> Basic to Advanced</li>
        </ul>

        {best !== null && (
          <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Trophy size={14} /> Your best: {best}%
          </p>
        )}

        <div className="mt-auto pt-5">
          <Link to={`/exam/${exam.id}`} className="btn-primary w-full">
            {best !== null ? 'Try again' : 'Start exam'}
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default ExamCard
