import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import type { Prompt } from '../types'
import { resolveMediaUrl } from '../utils/media'

interface PromptCardProps {
  prompt: Prompt
  index: number
}

export default function PromptCard({ prompt, index }: PromptCardProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt.prompt)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = prompt.prompt
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const mediaSrc = resolveMediaUrl(prompt.media.src)
  const posterSrc = prompt.media.poster ? resolveMediaUrl(prompt.media.poster) : undefined

  return (
    <article
      className="card group animate-fade-up"
      style={{ animationDelay: `${index * 60}ms`, opacity: 0 }}
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        {prompt.media.type === 'video' ? (
          <video
            className="h-full w-full object-cover"
            controls
            muted
            loop
            playsInline
            preload="metadata"
            src={mediaSrc}
            poster={posterSrc}
          />
        ) : (
          <img
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={mediaSrc}
            alt={prompt.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src =
                'data:image/svg+xml,' +
                encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="225" viewBox="0 0 400 225"><rect fill="#f1f5f9" width="400" height="225"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="14">图片加载失败</text></svg>',
                )
            }}
          />
        )}
      </div>

      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold leading-snug text-slate-900">{prompt.title}</h2>
          <span className="category-tag">{prompt.category}</span>
        </div>

        <div className="prompt-scroll max-h-36 overflow-y-auto rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-600">
            {prompt.prompt}
          </pre>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
            copied
              ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200'
              : 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 hover:bg-indigo-100'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              已复制
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              复制提示词
            </>
          )}
        </button>
      </div>
    </article>
  )
}
