import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Search, SearchX } from 'lucide-react'
import ExamCard from '../components/ExamCard'
import { useData } from '../context/DataContext'
import { categories } from '../utils/subjects'

const Exams = () => {
  const { exams } = useData()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const results = useMemo(() => {
    const q = search.trim().toLowerCase()
    return exams.filter(
      (e) => (category === 'All' || e.category === category) && (!q || `${e.title} ${e.description} ${e.category}`.toLowerCase().includes(q))
    )
  }, [exams, search, category])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">All exams</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">Each exam has 10 questions and 10 minutes. Pick one and begin.</p>

      <div className="card mt-6 grid gap-4 p-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="search" className="mb-1.5 block text-sm font-medium">Search exams</label>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input id="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="e.g. JavaScript, Math" className="input pl-9" />
          </div>
        </div>
        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium">Category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="input">
            <option>All</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-zinc-500" aria-live="polite">{results.length} {results.length === 1 ? 'exam' : 'exams'} found</p>

      {results.length ? (
        <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>{results.map((e) => <ExamCard key={e.id} exam={e} />)}</AnimatePresence>
        </div>
      ) : (
        <div className="card mt-3 py-16 text-center">
          <SearchX size={40} className="mx-auto text-zinc-400" />
          <p className="mt-3 font-semibold">No exams match your search</p>
          <p className="text-sm text-zinc-500">Try another word or choose All categories.</p>
        </div>
      )}
    </div>
  )
}

export default Exams
