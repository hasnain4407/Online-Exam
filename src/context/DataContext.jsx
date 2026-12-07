import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import exams from '../data/exams.json'

// Exams come from exams.json. Attempts (history and leaderboard) are saved in localStorage.
const DataContext = createContext()

export const DataProvider = ({ children }) => {
  const [attempts, setAttempts] = useLocalStorage('testora-attempts', [])
  const [playerName, setPlayerName] = useLocalStorage('testora-name', '')

  const saveAttempt = (attempt) => setAttempts((p) => [attempt, ...p])
  const deleteAttempt = (id) => setAttempts((p) => p.filter((a) => a.id !== id))
  const clearAttempts = () => setAttempts([])
  const bestFor = (examId) => {
    const mine = attempts.filter((a) => a.examId === examId)
    return mine.length ? Math.max(...mine.map((a) => a.percent)) : null
  }

  return (
    <DataContext.Provider value={{ exams, attempts, saveAttempt, deleteAttempt, clearAttempts, bestFor, playerName, setPlayerName }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)
