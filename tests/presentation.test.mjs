import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createQuoteRenderer } from '@shelamkoff/rector-renderer-quote'

test('quotation and attribution retain separate inline elements from the consumer', t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://example.test/', pretendToBeVisual: true })
  const { document } = window
  t.after(() => window.close())
  const renderer = createQuoteRenderer('reader', {})
  const render = data => renderer.render({ type: renderer.type, id: 'one', data },
    text => Object.assign(document.createElement('em'), { textContent: text }), { ownerDocument: document })
  const quote = render({ text: 'Words', caption: 'Writer' })
  assert.equal(quote.querySelector('p em').textContent, 'Words')
  assert.equal(quote.querySelector('cite em').textContent, 'Writer')
  assert.equal(quote.querySelector('[aria-hidden=true]').contains(quote.querySelector('cite')), false)
})
