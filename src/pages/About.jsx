import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'

const About = () => (
  <div className="mx-auto max-w-3xl px-4 py-10">
    <h1 className="text-3xl font-bold">About Testora</h1>
    <p className="mt-3 text-zinc-600 dark:text-zinc-400">
      Testora is an online examination system built as a practice platform. You choose a subject, answer timed
      multiple-choice questions and get your result straight away, with a level-wise breakdown and a full answer review.
    </p>

    <h2 className="mt-8 text-xl font-bold">How an exam works</h2>
    <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
      <li>Each exam has 10 questions: 4 Basic, 4 Medium and 2 Advanced.</li>
      <li>The timer runs for 10 minutes and the exam submits itself when it ends.</li>
      <li>Questions inside each level and the answer options are shuffled every attempt.</li>
      <li>The pass mark is 50%. Your results and the leaderboard are saved in your browser.</li>
    </ul>

    <h2 className="mt-8 text-xl font-bold">Contact</h2>
    <div className="card mt-3 space-y-3 p-5 text-sm">
      <a href="tel:+923107729503" className="flex items-center gap-3 hover:text-blue-600"><Phone size={18} /> 0310-0000000</a>
      <a href="mailto:gcsrwp4407@gmail.com" className="flex items-center gap-3 break-all hover:text-blue-600"><Mail size={18} className="shrink-0" /> gcsrwp4407@gmail.com</a>
    </div>

    <Link to="/exams" className="btn-primary mt-8">Start an exam</Link>
  </div>
)

export default About
