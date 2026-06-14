import { content, type Dict } from './content'
import { useLang } from './store'

export { useLang } from './store'
export type { Lang } from './store'
export type { Dict } from './content'

/** Returns the content dictionary for the active language. */
export function useContent(): Dict {
  const lang = useLang((s) => s.lang)
  return content[lang]
}
