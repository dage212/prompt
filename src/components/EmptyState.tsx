import { Inbox } from 'lucide-react'

export default function EmptyState() {
  return (
    <div className="col-span-full py-20 text-center">
      <div className="mx-auto inline-flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white px-10 py-8 shadow-sm">
        <Inbox className="h-10 w-10 text-slate-300" />
        <p className="text-lg font-medium text-slate-600">该分类下暂无提示词</p>
        <p className="text-sm text-slate-400">试试选择其他分类，或在 prompts.json 中添加新内容</p>
      </div>
    </div>
  )
}
