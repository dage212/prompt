function escapeHtml(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

export function renderFilterBar(categories: string[], activeCategory: string | null): string {
  const allActive = activeCategory === null ? 'filter-pill-active' : ''

  const categoryButtons = categories
    .map((cat) => {
      const isActive = activeCategory === cat ? 'filter-pill-active' : ''
      return `
        <button
          type="button"
          class="filter-pill ${isActive}"
          data-category="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>
      `
    })
    .join('')

  return `
    <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="分类筛选">
      <button
        type="button"
        class="filter-pill ${allActive}"
        data-category=""
      >全部</button>
      ${categoryButtons}
    </div>
  `
}

export function bindFilterBar(
  container: HTMLElement,
  onFilter: (category: string | null) => void,
): void {
  container.querySelectorAll<HTMLButtonElement>('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category
      onFilter(category === '' ? null : (category ?? null))
    })
  })
}
