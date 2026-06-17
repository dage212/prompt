interface FilterBarProps {
  categories: string[]
  activeCategory: string | null
  onChange: (category: string | null) => void
}

export default function FilterBar({ categories, activeCategory, onChange }: FilterBarProps) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="分类筛选">
      <button
        type="button"
        role="tab"
        aria-selected={activeCategory === null}
        className={`filter-pill ${activeCategory === null ? 'filter-pill-active' : ''}`}
        onClick={() => onChange(null)}
      >
        全部
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          role="tab"
          aria-selected={activeCategory === cat}
          className={`filter-pill ${activeCategory === cat ? 'filter-pill-active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
