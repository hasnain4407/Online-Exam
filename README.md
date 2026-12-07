# Testora - Online Examination System

Responsive online exam platform for the SQROCK IT Solutions Web Development Internship (Phase 1, Task 4).

- **Live demo:** https://online-exam-self.vercel.app/
- **Source code:** https://github.com/hasnain4407/Online-Exam

## Screenshots
| Home | Exams | Exam |
| --- | --- | --- |
| ![Home](screenshots/home.png) | ![Exams](screenshots/exams.png) | ![Exam](screenshots/exam.png) |

| Result | Leaderboard | Dark mode |
| --- | --- | --- |
| ![Result](screenshots/result.png) | ![Leaderboard](screenshots/leaderboard.png) | ![Dark](screenshots/dark.png) |

## Features
### Required
- **Homepage:** hero, platform introduction, available exams and call-to-action buttons
- **Exam listing:** name, subject category, duration, number of questions, difficulty and a Start button
- **Exam interface:** multiple-choice questions, previous/next navigation, answer selection and submit
- **Result page:** total score, correct, wrong and skipped answers, percentage and pass or fail
- **Timer:** countdown during the exam; the exam is submitted automatically when time ends
- **Responsive design** for mobile, tablet and desktop
- **Navigation bar and footer** with about, contact and social links

### Bonus
- Question categories (Web Design, Programming, School Subjects) with search and category filter
- Random question generation: questions inside each level and the answer options are shuffled every attempt
- Leaderboard (top 10 scores, with an exam filter)
- Exam history with delete option
- Question navigator showing answered and unanswered questions
- Level-wise score (Basic, Medium, Advanced) and a full answer review
- Dark mode and animations

## Exams
10 exams with 10 questions each (100 questions, Basic to Advanced): HTML, CSS, JavaScript, Node.js, NPM and Packages, Bootstrap, Tailwind CSS, Mathematics, Islamiyat and Pakistan History.

## Tech stack
React 18, Vite, Tailwind CSS v4, React Router v6, Framer Motion, Lucide icons. Questions are stored in `src/data/exams.json`; results are saved in the browser with LocalStorage.

## Run locally
```bash
npm install
npm run dev
```
Production build: `npm run build`

## Folder structure
```
src/
  components/  Navbar, Footer, ExamCard, ThemeToggle, Reveal
  pages/       Home, Exams, Exam, Result, History, Leaderboard, About, NotFound
  context/     ThemeContext (dark mode), DataContext (exams and attempts)
  hooks/       useLocalStorage
  utils/       exam (shuffle, scoring), subjects
  data/        exams.json
```

## Add or edit questions
Open `src/data/exams.json`. Each question has `level` (Basic, Medium or Advanced), `q`, four `options` and `answer`, which is the index of the correct option in `options` (0 is the first). Options are shuffled automatically when the exam starts.

## Notes
- There is no backend, so results and the leaderboard exist only in the browser used for the exam.
- Please verify the Islamiyat and History questions against your own textbook before using them for real teaching.

## Deploy
Push to GitHub and import the repository in Vercel (build `npm run build`, output `dist`). `vercel.json` makes page refresh work with React Router.

## Author
**Muhammad Hasnain Khan** - Computer Science student and Web Development Intern at SQROCK IT Solutions.

Contact: gcsrwp4407@gmail.com
