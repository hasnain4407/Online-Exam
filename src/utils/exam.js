import { levels } from './subjects'

export const shuffle = (list) => {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Random questions for every attempt: order stays Basic -> Medium -> Advanced,
// but questions inside each level and the answer options are shuffled.
export const prepareQuestions = (exam) =>
  levels.flatMap((level) =>
    shuffle(exam.questions.filter((q) => q.level === level)).map((q) => {
      const correctText = q.options[q.answer]
      const options = shuffle(q.options)
      return { id: q.id, level: q.level, q: q.q, options, correct: options.indexOf(correctText) }
    })
  )

export const buildAttempt = (exam, questions, answers, name, timeTaken) => {
  const levelStats = Object.fromEntries(levels.map((l) => [l, { correct: 0, total: 0 }]))
  let correct = 0
  let unanswered = 0
  questions.forEach((q, i) => {
    levelStats[q.level].total += 1
    if (answers[i] === null) unanswered += 1
    else if (answers[i] === q.correct) {
      correct += 1
      levelStats[q.level].correct += 1
    }
  })
  const total = questions.length
  return {
    id: `ATT-${Date.now().toString(36).toUpperCase()}`,
    examId: exam.id,
    examTitle: exam.title,
    name,
    total,
    correct,
    wrong: total - correct - unanswered,
    unanswered,
    percent: Math.round((correct / total) * 100),
    timeTaken,
    levels: levelStats,
    review: questions.map((q, i) => ({ q: q.q, level: q.level, options: q.options, correct: q.correct, chosen: answers[i] })),
    date: new Date().toISOString(),
  }
}

export const formatTime = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`
export const passMark = 50
