import { FileCode2, Palette, Braces, Server, Package, LayoutGrid, Wind, Calculator, BookOpen, Landmark } from 'lucide-react'

export const subjectStyles = {
  html: { icon: FileCode2, gradient: 'from-orange-600 to-amber-500' },
  css: { icon: Palette, gradient: 'from-blue-600 to-sky-500' },
  javascript: { icon: Braces, gradient: 'from-yellow-500 to-amber-400' },
  nodejs: { icon: Server, gradient: 'from-emerald-600 to-green-500' },
  npm: { icon: Package, gradient: 'from-red-600 to-rose-500' },
  bootstrap: { icon: LayoutGrid, gradient: 'from-violet-600 to-purple-500' },
  tailwind: { icon: Wind, gradient: 'from-cyan-600 to-teal-500' },
  math: { icon: Calculator, gradient: 'from-indigo-600 to-blue-500' },
  islamiyat: { icon: BookOpen, gradient: 'from-teal-700 to-emerald-600' },
  history: { icon: Landmark, gradient: 'from-stone-600 to-amber-700' },
}

export const categories = ['Web Design', 'Programming', 'School Subjects']
export const levels = ['Basic', 'Medium', 'Advanced']
