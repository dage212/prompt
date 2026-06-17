import './styles/main.css'
import { renderFilterBar, bindFilterBar } from './components/filter-bar'
import { renderPromptCard, bindCopyButtons } from './components/prompt-card'
import type { Prompt } from './types'

const app = document.querySelector<HTMLDivElement>('#app')!
let allPrompts: Prompt[] = []
let activeCategory: string | null = null

async function init(): Promise<void> {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}data/prompts.json`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    allPrompts = (await res.json()) as Prompt[]
    render()
  } catch (err) {
    app.innerHTML = `
      <div class="flex min-h-screen items-center justify-center p-8">
        <div class="glass-card max-w-md p-8 text-center">
          <p class="text-lg font-medium text-red-300">加载提示词数据失败</p>
          <p class="mt-2 text-sm text-slate-400">${err instanceof Error ? err.message : '未知错误'}</p>
        </div>
      </div>
    `
  }
}

function getCategories(): string[] {
  return [...new Set(allPrompts.map((p) => p.category))].sort()
}

function getFilteredPrompts(): Prompt[] {
  if (activeCategory === null) return allPrompts
  return allPrompts.filter((p) => p.category === activeCategory)
}

function render(): void {
  const categories = getCategories()
  const filtered = getFilteredPrompts()

  app.innerHTML = `
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header class="mb-10 text-center">
        <div class="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-1 text-sm text-indigo-300">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          Prompt Collection
        </div>
        <h1 class="bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
          提示词收藏库
        </h1>
        <p class="mx-auto mt-4 max-w-xl text-slate-400">
          精选 AI 提示词，一键复制即用
        </p>
        <p class="mt-2 text-sm text-slate-500">
          共 <span id="prompt-count" class="font-medium text-indigo-300">${filtered.length}</span> 条提示词
        </p>
      </header>

      <section class="mb-8" id="filter-section">
        ${renderFilterBar(categories, activeCategory)}
      </section>

      <section id="prompt-grid" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        ${filtered.length > 0
          ? filtered.map(renderPromptCard).join('')
          : `
            <div class="col-span-full py-20 text-center">
              <div class="glass-card mx-auto inline-block px-8 py-6">
                <p class="text-lg text-slate-300">该分类下暂无提示词</p>
                <p class="mt-1 text-sm text-slate-500">试试选择其他分类，或在 prompts.json 中添加新内容</p>
              </div>
            </div>
          `
        }
      </section>

      <footer class="mt-16 border-t border-white/5 py-8 text-center text-sm text-slate-500">
        手动编辑 <code class="rounded bg-slate-800 px-1.5 py-0.5 text-indigo-300">public/data/prompts.json</code> 即可添加新提示词
      </footer>
    </div>
  `

  bindFilterBar(document.getElementById('filter-section')!, (category) => {
    activeCategory = category
    render()
  })

  const promptTextById = new Map(filtered.map((p) => [p.id, p.prompt]))
  bindCopyButtons(document.getElementById('prompt-grid')!, promptTextById)
}

init()
