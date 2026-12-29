import { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { Calculator } from 'lucide-react'
import '../../../src/styles/index.css'
import type { Question } from '../../../src/types'
import { QuestionCard } from '../../../src/components/quiz/QuestionCard'
import { FigureView } from '../../../src/components/figures/LazyFigure'
import { SAMPLE_FIGURES } from '../../../src/components/figures/samples'
import SciPanel from '../../../src/components/calculator/SciPanel'
import { setCalcMode, setCalcOpen, useCalcStore } from '../../../src/components/calculator/calcStore'
import cstr from '../cstr.json'
import cmst from '../cmst.json'
import chge from '../chge.json'

// ?bank=<part or slice>, e.g. cstr-a, b01-cstr-a, eeps-a, b01-eeps; &figures lists only its drawings; ?bank=samples shows one of every drawing
const params = new URLSearchParams(location.search)
const bank = params.get('bank')
const files = import.meta.glob<Question[]>(['../../{civil,electrical,mechanical,pharmacy,civil-service}-bank/*/quizzes.json', '../../../src/data/mockBoards/{civil,ree,rme,mech,phle,cse}/parts/*.json'], { eager: true, import: 'default' })
const part = Object.entries(files).find(([path]) => path.endsWith(`-bank/${bank}/quizzes.json`) || path.endsWith(`/parts/${bank}.json`))?.[1]
const samples = SAMPLE_FIGURES.map((figure, i) => ({ id: `${i}-${figure.type}`, question: '', options: [], answer: 0, explanation: '', figure }))
const ITEMS = bank === 'samples' ? (samples as unknown as Question[]) : (part ?? ([...cstr, ...cmst, ...chge] as unknown as Question[]))
if (params.has('complex')) setCalcMode('scientific', true)
const button = 'rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-200'

function Preview() {
  const [n, setN] = useState(Math.max(0, ITEMS.findIndex((q) => q.id === params.get('q'))))
  const [picks, setPicks] = useState<Record<string, number>>({})
  const [dark, setDark] = useState(params.has('dark'))
  const { active, open } = useCalcStore()
  const q = ITEMS[n]
  const checked = picks[q.id] !== undefined || params.has('answers')
  const score = ITEMS.filter((i) => picks[i.id] === i.answer).length

  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])
  useEffect(() => { window.scrollTo(0, 0) }, [n])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4">
      <div className="mx-auto max-w-2xl space-y-4 pb-24">
        <div className="flex items-center justify-between gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
          <span>{q.id} · {n + 1} of {ITEMS.length} · {score} correct of {Object.keys(picks).length}</span>
          <button className={button} onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</button>
        </div>
        <QuestionCard
          key={q.id}
          question={q}
          selectedIdx={picks[q.id]}
          showFeedback={checked}
          isBookmarked={false}
          onBookmarkToggle={() => undefined}
          onSelectOption={(o) => !checked && setPicks({ ...picks, [q.id]: o })}
        />
        <div className="flex justify-between">
          <button className={button} disabled={n === 0} onClick={() => setN(n - 1)}>Previous</button>
          <button className={button} disabled={n === ITEMS.length - 1} onClick={() => setN(n + 1)}>Next</button>
        </div>
      </div>
      {active > 0 && (open ? <SciPanel /> : (
        <button aria-label="Open calculator" onClick={() => setCalcOpen(true)} className="fixed bottom-6 right-6 z-40 rounded-full bg-blue-600 p-4 text-white shadow-2xl">
          <Calculator className="w-5 h-5" />
        </button>
      ))}
    </div>
  )
}

function Figures() {
  return (
    <div className="grid grid-cols-4 gap-2 bg-white p-2 text-xs">
      {ITEMS.map((q) => q.figure && <div key={q.id}><b>{q.id}</b><FigureView figure={q.figure} /></div>)}
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<MemoryRouter>{params.has('figures') ? <Figures /> : <Preview />}</MemoryRouter>)
