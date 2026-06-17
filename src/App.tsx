import { useEffect, useMemo, useState } from 'react'
import type { Prompt } from './types'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import PromptCard from './components/PromptCard'
import EmptyState from './components/EmptyState'

export default function App() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/prompts.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<Prompt[]>
      })
      .then(setPrompts)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : '未知错误')
      })
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(
    () => [...new Set(prompts.map((p) => p.category))].sort(),
    [prompts],
  )

  const filtered = useMemo(
    () => (activeCategory ? prompts.filter((p) => p.category === activeCategory) : prompts),
    [prompts, activeCategory],
  )

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-500" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <p className="text-lg font-medium text-red-600">加载提示词数据失败</p>
          <p className="mt-2 text-sm text-slate-500">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Header count={filtered.length} />
      <FilterBar
        categories={categories}
        activeCategory={activeCategory}
        onChange={setActiveCategory}
      />
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length > 0
          ? filtered.map((prompt, i) => (
              <PromptCard key={prompt.id} prompt={prompt} index={i} />
            ))
          : <EmptyState />}
      </section>
      <footer className="mt-16 border-t border-slate-200 py-8 text-center text-sm text-slate-400">
        手动编辑{' '}
        <code className="rounded-md bg-slate-100 px-2 py-0.5 text-indigo-600">
          public/data/prompts.json
        </code>{' '}
        即可添加新提示词
      </footer>
    </div>
  )
}
