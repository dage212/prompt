/** 将 JSON 中的本地路径转为带 base 前缀的完整 URL（GitHub Pages 子路径部署必需） */
export function resolveMediaUrl(src: string): string {
  if (/^https?:\/\//i.test(src)) return src
  const base = import.meta.env.BASE_URL
  const path = src.startsWith('/') ? src.slice(1) : src
  return `${base}${path}`
}
