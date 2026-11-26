import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from './App.jsx'

test('shows the four pipeline steps', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toContain('Push')
  expect(html).toContain('Test')
  expect(html).toContain('Build')
  expect(html).toContain('Deploy')
})
