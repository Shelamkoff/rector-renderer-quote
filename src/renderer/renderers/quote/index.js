import { setTrustedHtml } from '@shelamkoff/rector-model/shared/sanitize/sanitizeHtml.js'
// @ts-check
import { quoteDataSchema } from '@shelamkoff/rector-model/shared/blockSchemas/quote.js'
import { registerBundledRendererStyle } from '@shelamkoff/rector-model/renderer/bundledStyles.js'

const styles = registerBundledRendererStyle(new URL('./styles.css?no-inline', import.meta.url).href)

// Tabler icon: quote
const ICON_QUOTE = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/></svg>`

/**
 * Quote block renderer — callout style with icon
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} _locale
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').QuoteBlock>}
 */
export function createQuoteRenderer(classPrefix, _locale) {
  return {
    type: 'quote',
    schema: quoteDataSchema,
    styles: [styles],

    /**
     * @param {import('@shelamkoff/rector-model/shared/blockDataTypes.js').QuoteBlock} block
     * @param {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').InlineParser} parseInline
     * @returns {HTMLElement}
     */
    render(block, parseInline, context = { ownerDocument: globalThis.document }) {
      const { text, caption } = block.data

      const blockquote = context.ownerDocument.createElement('blockquote')
      blockquote.className = `${classPrefix}-quote`

      const icon = context.ownerDocument.createElement('span')
      icon.className = `${classPrefix}-quote__icon`
      icon.setAttribute('aria-hidden', 'true')
      setTrustedHtml(icon, ICON_QUOTE)

      const body = context.ownerDocument.createElement('div')
      body.className = `${classPrefix}-quote__body`

      const content = context.ownerDocument.createElement('p')
      content.className = `${classPrefix}-quote__text`
      content.appendChild(parseInline(text))
      body.appendChild(content)

      if (caption) {
        const cite = context.ownerDocument.createElement('cite')
        cite.className = `${classPrefix}-quote__caption`
        cite.appendChild(parseInline(caption))
        body.appendChild(cite)
      }

      blockquote.appendChild(icon)
      blockquote.appendChild(body)

      return blockquote
    },
  }
}
