import type { CheerioAPI } from 'cheerio'
import MurmurHash3 from 'imurmurhash'
import { normalizeText } from './dom'

export function textStats(dom: CheerioAPI): { wordCount: number, contentFingerprint: string } {
  dom('script,style,noscript').remove()
  const text = normalizeText(dom.root().text()).toLowerCase()

  const words = text.match(/\b[\p{L}\p{N}_-]+\b/gu)
  const wordCount = words?.length ?? 0

  if (!text) {
    return {
      wordCount,
      contentFingerprint: '',
    }
  }

  return {
    wordCount,
    contentFingerprint: MurmurHash3(text).result().toString(16),
  }
}
