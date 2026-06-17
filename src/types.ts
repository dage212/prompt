export interface PromptMedia {
  type: 'image' | 'video'
  src: string
  poster?: string
}

export interface Prompt {
  id: string
  title: string
  category: string
  media: PromptMedia
  prompt: string
}
