import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Trophy } from 'lucide-react'
import { useData } from '../context/DataContext'
import { formatTime } from '../utils/exam'

const Leaderboard = () => {
  const { exams, attempts } = useData()
  const [examId, setExamId] = useState('all')

  // Highest percentage first; the faster time wins a tie.
  const top = useMemo(
    () => attempts.filter((a) => examId === 'all' || a.examId === examId)
      .sort((x, y) => y.percent - x.percent || x.timeTaken - y.timeTaken).slice(0, 10),
    [attempts, examId]
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Leaderboard</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">Top 10 scores on this device. Higher score wins, then faster time.</p>

      <div className="mt-6 max-w-xs">
        <label htmlFor="exam" className="mb-1.5 block text-sm font-medium">Exam</label>
        <select id="exam" value={examId} onChange={(e) => setExamId(e.target.value)} className="input">
          <option value="all">All exams</option>
          {exams.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
        </select>
      </div>

      {top.length === 0 ? (
        <div className="card mt-6 py-16 text-center">
          <Trophy size={40} className="mx-auto text-zinc-400" />
          <p className="mt-3 font-semibold">No scores yet</p>
          <p className="text-sm text-zinc-500">Take an exam to be the first on the board.</p>
          <Link to="/exams" className="btn-primary mt-5">Start an exam</Link>
        </div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
              <tr>
                <th className="p-3 font-medium">Rank</th>
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Exam</th>
                <th className="p-3 font-medium">Score</th>
                <th className="p-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {top.map((a, i) => (
                <tr key={a.id}>
                  <td className="p-3 font-display font-extrabold">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td>
                  <td className="p-3 font-semibold">{a.name}</td>
                  <td className="p-3">{a.examTitle}</td>
                  <td className="p-3">{a.percent}% ({a.correct}/{a.total})</td>
                  <td className="p-3">{formatTime(a.timeTaken)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Leaderboard
