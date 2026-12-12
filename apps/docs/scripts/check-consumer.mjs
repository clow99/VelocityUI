import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const { componentDocs, exampleSource } = require('../src/lib/componentDocs.ts')
const { playgrounds, defaults, playgroundSource } = require('../src/lib/playgrounds.ts')
const docs = dirname(import.meta.dirname)
const fixture = join(docs, '.next', 'consumer-check')
const guide = readFileSync(join(docs, 'public/downloads/velocityui-ai-guide.md'), 'utf8')
mkdirSync(join(fixture, 'app'), { recursive: true })
// Do not inherit .next/package.json's CommonJS setting or the docs' Next configuration.
writeFileSync(join(fixture, 'package.json'), JSON.stringify({ private: true, type: 'module' }))
writeFileSync(join(fixture, 'next.config.mjs'), 'export default {}\n')

// Resolve the npm alias from the parent docs project, bypassing the workspace symlink.
function writeModule(name, source) {
  const code = source.replaceAll('@velocityuikit/velocityui', 'velocityui-published')
  writeFileSync(join(fixture, 'app', name + '.tsx'), code)
}

for (const file of ['layout', 'providers']) {
  const block = guide.split('```tsx').map(text => text.split('```')[0].trim())
    .find(text => text.startsWith('// app/' + file + '.tsx'))
  assert.ok(block, 'Missing Next.js guide sample for ' + file)
  writeModule(file, block)
}

const demos = ['button', 'avatar', 'input', 'badge', 'radiogroup', 'table']
for (const slug of demos) {
  writeModule(slug, exampleSource(componentDocs[slug].examples[0].code))
}
for (const kind of playgrounds) {
  writeModule('play-' + kind, playgroundSource(kind, defaults))
}
writeModule('page', [
  ...demos.map(slug => `import ${componentDocs[slug].name} from './${slug}'`),
  ...playgrounds.map(kind => `import Play${componentDocs[kind].name} from './play-${kind}'`),
  'export default function Page() { return <main>',
  ...demos.map(slug => `<${componentDocs[slug].name} />`),
  ...playgrounds.map(kind => `<Play${componentDocs[kind].name} />`),
  '</main> }',
].join('\n'))

execFileSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], {
  cwd: fixture, stdio: 'inherit',
})
const html = readFileSync(join(fixture, '.next/server/app/index.html'), 'utf8')
assert.match(html, /<button[^>]*>.*?Add to collection/s)
assert.match(html, /aria-label="Project contributors"/)
assert.match(html, /<table[ >]/)
for (const expected of ['Continue', 'Email address', 'Select a country', 'Open dialog', 'Alice Brown']) {
  assert.ok(html.includes(expected), `Missing playground output: ${expected}`)
}
console.log(`Published package rendered the guide provider, ${demos.length} examples and ${playgrounds.length} playgrounds in a Next.js server page.`)
