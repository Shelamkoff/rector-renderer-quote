import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { JSDOM } from 'jsdom'
import { parseInline } from '@shelamkoff/rector-model/shared/sanitize/parseInline.js'
import { createQuoteRenderer } from '@shelamkoff/rector-renderer-quote'

const { window } = new JSDOM()
const { document: ownerDocument } = window
after(() => window.close())

const parse = text => parseInline(text, ownerDocument)

const renderer = createQuoteRenderer('article', {})

test('a quotation keeps the quote and its attribution distinct', () => {
  const data = { text: 'Start <b>here</b>.', caption: 'A. <i>Writer</i>' }
  const quote = renderer.render({ data }, parse, { ownerDocument })
  assert.equal(quote.localName, 'blockquote')
  assert.equal(quote.querySelector('p').textContent, 'Start here.')
  assert.equal(quote.querySelector('cite').textContent, 'A. Writer')
  assert.equal(quote.querySelector('cite i').textContent, 'Writer')
})

test('a quotation without attribution does not display an empty citation', () => {
  const quote = renderer.render({ data: { text: 'Anonymous' } }, parse, { ownerDocument })
  assert.equal(quote.querySelector('cite'), null)
  assert.equal(quote.querySelector('p').textContent, 'Anonymous')
})
