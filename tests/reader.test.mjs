import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createQuoteRenderer } from '@shelamkoff/rector-renderer-quote'

test('a quotation without attribution has no empty footer or second text block', t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://reader.test/', pretendToBeVisual: true })
  const { document } = window
  const renderer = createQuoteRenderer('reader', {})
  const data = { text: '<i>One</i><br>Two', caption: '' }
  const parse = html => {
    const template = document.createElement('template')
    template.innerHTML = html
    return template.content
  }
  const output = renderer.render({ type: renderer.type, id: 'one', data }, parse, { ownerDocument: document })
  t.after(() => { renderer.destroy?.(output); window.close() })
  document.querySelector('main').append(output)
  assert.equal(output.querySelector('i').textContent, 'One')
  assert.equal(output.querySelectorAll('br').length, 1)
  assert.equal(output.querySelector('cite, footer, figcaption'), null)
  assert.equal(output.textContent, 'OneTwo')
})
