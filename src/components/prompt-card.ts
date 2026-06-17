import type { Prompt } from '../types'

function escapeHtml(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

function renderMedia(media: Prompt['media']): string {
  if (media.type === 'video') {
    const poster = media.poster ? ` poster="${escapeHtml(media.poster)}"` : ''
    return `
      <video
        class="h-full w-full object-cover"
        controls
        muted
        loop
        playsinline
        preload="metadata"
        src="${escapeHtml(media.src)}"${poster}
      ></video>
    `
  }

  return `
    <img
      class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      src="${escapeHtml(media.src)}"
      alt=""
      loading="lazy"
      onerror="this.src='data:image/svg+xml,${encodeURIComponent('<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"400\" height=\"225\" viewBox=\"0 0 400 225\"><rect fill=\"%231e293b\" width=\"400\" height=\"225\"/><text x=\"50%\" y=\"50%\" dominant-baseline=\"middle\" text-anchor=\"middle\" fill=\"%2364748b\" font-family=\"sans-serif\" font-size=\"14\">图片加载失败</text></svg>')}'"
    />
  `
}

export function renderPromptCard(prompt: Prompt): string {
  return `
    <article
      class="glass-card group animate-fade-in overflow-hidden"
      data-prompt-id="${escapeHtml(prompt.id)}"
    >
      <div class="relative aspect-video overflow-hidden bg-slate-800/50">
        ${renderMedia(prompt.media)}
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
      </div>

      <div class="flex flex-col gap-3 p-5">
        <div class="flex items-start justify-between gap-3">
          <h2 class="text-lg font-semibold leading-snug text-white">${escapeHtml(prompt.title)}</h2>
          <span class="category-badge shrink-0">${escapeHtml(prompt.category)}</span>
        </div>

        <div class="max-h-36 overflow-y-auto rounded-lg bg-slate-900/50 p-3 text-sm leading-relaxed text-slate-300 scrollbar-thin">
          <pre class="whitespace-pre-wrap font-sans">${escapeHtml(prompt.prompt)}</pre>
        </div>

        <button
          type="button"
          class="copy-btn w-full justify-center"
          data-prompt-id="${escapeHtml(prompt.id)}"
          aria-label="复制提示词：${escapeHtml(prompt.title)}"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span class="copy-label">复制提示词</span>
        </button>
      </div>
    </article>
  `
}

export function bindCopyButtons(
  container: HTMLElement,
  promptTextById: Map<string, string>,
): void {
  container.querySelectorAll<HTMLButtonElement>('[data-prompt-id]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.promptId
      const text = id ? promptTextById.get(id) : undefined
      if (!text) return

      try {
        await navigator.clipboard.writeText(text)
        showCopiedState(btn)
      } catch {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        showCopiedState(btn)
      }
    })
  })
}

function showCopiedState(btn: HTMLButtonElement): void {
  const label = btn.querySelector('.copy-label')
  if (!label) return

  const original = label.textContent
  btn.classList.add('copy-btn-copied')
  label.textContent = '已复制'

  setTimeout(() => {
    btn.classList.remove('copy-btn-copied')
    label.textContent = original
  }, 2000)
}
