import { Sparkles } from 'lucide-react'

interface HeaderProps {
  count: number
}

export default function Header({ count }: HeaderProps) {
  return (
    <header className="mb-10 text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
        <Sparkles className="h-4 w-4" />
        Prompt Collection
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        提示词收藏库
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-slate-500">
        精选 AI 提示词，分类浏览，一键复制即用
      </p>
      <p className="mt-2 text-sm text-slate-400">
        共 <span className="font-semibold text-indigo-600">{count}</span> 条提示词
      </p>
    </header>
  )
}
