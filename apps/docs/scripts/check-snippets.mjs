import assert from 'node:assert/strict'
import { readFileSync, realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import ts from 'typescript'
import { checkExampleComponents } from './example-components.mjs'

checkExampleComponents()

const require = createRequire(import.meta.url)
const { componentDocs, exampleSource } = require('../src/lib/componentDocs.ts')
const { docsVersion } = require('../src/lib/release.ts')
const { playgrounds, defaults, controls, choices, progressValues, toggles, playgroundSource } = require('../src/lib/playgrounds.ts')
const root = dirname(import.meta.dirname)
const library = '@velocityuikit/velocityui'
const published = dirname(require.resolve('velocityui-published'))
const workspace = dirname(require.resolve(library))
assert.notEqual(realpathSync(published), realpathSync(workspace), 'Expected a separate npm package')
const manifest = JSON.parse(readFileSync(join(published, '../package.json'), 'utf8'))
assert.equal(manifest.name, library)
assert.equal(manifest.version, docsVersion)
assert.ok(readFileSync(join(root, 'public/downloads/velocityui-ai-guide.md'), 'utf8').includes(`${library}@${docsVersion}`))

// Keep each example an independent consumer module, so imports cannot leak between snippets.
const examples = new Map()
for (const doc of Object.values(componentDocs)) {
  assert.ok(doc.examples.length, `Missing examples for ${doc.name}`)
  doc.examples.forEach(({ code, title }, index) => {
    const file = join(root, `${doc.slug}-${index}.tsx`).replaceAll('\\', '/')
    examples.set(file, { code: exampleSource(code), title: `${doc.name} / ${title}` })
  })
}
assert.ok(examples.size)
const staticCount = examples.size

// The playground can produce code that the hand-written examples never use.
for (const kind of playgrounds) {
  const settings = Object.fromEntries(choices[kind].map(key => [key, controls[key][1]]))
  if (kind === 'progress') settings.amount = progressValues
  for (const key of Object.keys(toggles[kind])) settings[key] = [false, true]
  const combinations = Object.entries(settings).reduce(
    (rows, [key, values]) => rows.flatMap(row => values.map(value => ({ ...row, [key]: value }))),
    [{}],
  )
  combinations.forEach((settings, index) => {
    const code = playgroundSource(kind, { ...defaults, ...settings })
    assert.match(code, /^'use client'/)
    const file = join(root, `playground-${kind}-${index}.tsx`).replaceAll('\\', '/')
    examples.set(file, { code, title: `${kind} playground ${JSON.stringify(settings)}` })
  })
}

for (const [label, dist] of [['npm', published], ['workspace', workspace]]) {
  const declaration = join(dist, 'index.d.ts')
  const options = {
    strict: true, skipLibCheck: true, noEmit: true, esModuleInterop: true, types: [],
    target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
    paths: { [library]: [declaration] },
  }
  const host = ts.createCompilerHost(options)
  const read = host.readFile
  host.readFile = file => examples.get(file)?.code ?? read(file)
  const program = ts.createProgram([...examples.keys()], options, host)
  assert.ok(program.getSourceFile(declaration), `Failed to load ${declaration}. Build the library first.`)
  const diagnostics = ts.getPreEmitDiagnostics(program)
  for (const diagnostic of diagnostics) {
    const { file, start, code, messageText } = diagnostic
    const title = examples.get(file?.fileName)?.title ?? file?.fileName ?? 'TypeScript'
    const line = file && start != null ? file.getLineAndCharacterOfPosition(start).line + 1 : 0
    console.error(`[${label}] ${title}:${line} TS${code} ${ts.flattenDiagnosticMessageText(messageText, ' ')}`)
  }
  if (diagnostics.length) process.exitCode = 1
  console.log(`${label} · ${staticCount} examples · ${examples.size - staticCount} playground settings · ${diagnostics.length} diagnostics`)
}

// Check the built entry points as bundlers can strip source directives.
for (const name of ['index.js', 'index.cjs']) {
  assert.match(readFileSync(join(workspace, name), 'utf8'), /^\s*['"]use client['"]/, name)
}
