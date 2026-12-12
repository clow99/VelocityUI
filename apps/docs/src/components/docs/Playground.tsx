'use client'

import { useId, useState } from 'react'
import { Avatar, Badge, Checkbox, Input, Progress, RadioGroup, Select, Slider, Switch, Tabs, Textarea } from '@velocityuikit/velocityui'
import { CopyButton } from '@/components/CopyButton'
import { Icon } from '@/components/Icon'
import { docsVersion } from '@/lib/release'
import {
  badgeLabels, choices, controls, countries, defaults, plans, playgroundProps, playgroundSource,
  progressValues, tabItems, toggles,
  type PlaygroundKind, type Settings,
} from '@/lib/playgrounds'
import { ButtonPlayground } from './ButtonPlayground'
import { DialogPreview } from './previews/DialogPreview'
import { TablePreview } from './previews/TablePreview'
import styles from './Playground.module.css'

// Highlight the generated TSX as text, without loading the server highlighter in the browser.
function Source({ code }: { code: string }) {
  const parts = code.split(/('[^'\n]*'|"[^"\n]*"|\b(?:import|from|export|default|function|return|const|if|false|true|keyof|typeof)\b|\b[A-Z]\w*\b)/g)
  return parts.map((part, i) => {
    if (i % 2 === 0) return part
    const style = /^['"]/.test(part) ? styles.string : /^[A-Z]/.test(part) ? styles.symbol : styles.keyword
    return <span key={i} className={style}>{part}</span>
  })
}

function Demo({ kind, settings }: { kind: PlaygroundKind; settings: Settings }) {
  const props = playgroundProps(settings)
  const [volume, setVolume] = useState(65)
  switch (kind) {
    case 'button': return <ButtonPlayground {...props.button} />
    case 'input': return <Input {...props.input} />
    case 'select': return <Select {...props.select} options={countries} />
    case 'dialog': return <DialogPreview {...props.dialog} />
    case 'table': return <TablePreview {...props.table} />
    case 'tabs': return <Tabs {...props.tabs} items={tabItems(settings.disableTeam)} />
    case 'progress': return <Progress {...props.progress} />
    case 'badge': return <Badge {...props.badge}>{badgeLabels[settings.badgeColor]}</Badge>
    case 'avatar': return <Avatar {...props.avatar} />
    case 'checkbox': return <Checkbox {...props.checkbox} />
    case 'switch': return <Switch {...props.switch} />
    case 'textarea': return <Textarea {...props.textarea} />
    case 'slider': return <Slider {...props.slider} value={volume} onChange={setVolume} />
    case 'radiogroup': return <RadioGroup {...props.radiogroup} options={plans} />
  }
}

export function Playground({ kind, name }: { kind: PlaygroundKind; name: string }) {
  const [settings, setSettings] = useState(defaults)
  const [revision, setRevision] = useState(0)
  const [showCode, setShowCode] = useState(true)
  const [expanded, setExpanded] = useState(false)
  const codeId = useId()
  const source = playgroundSource(kind, settings)
  const lines = source.split('\n').length

  function choice(key: keyof typeof controls) {
    const [label, values] = controls[key]
    return (
      <label className={styles.select} key={key}>
        {label}
        <select
          value={settings[key]}
          onChange={event => setSettings({ ...settings, [key]: event.target.value })}
        >
          {values.map(value => <option key={value} value={value}>{value}</option>)}
        </select>
      </label>
    )
  }

  return (
    <section
      data-playground={kind}
      aria-label={name + ' playground'}
      className={styles.playground + (kind === 'table' ? ' ' + styles.wide : '')}
    >
      <header className={styles.header}>
        <h2><span className="status-dot" />Playground</h2>
        <span>TSX for npm {docsVersion}</span>
        <button
          className={styles.reset}
          type="button"
          onClick={() => {
            setSettings(defaults)
            // Reset form input, table ordering and other local demo state as well.
            setRevision(value => value + 1)
          }}
        >
          <Icon name="reset" size={15} />Reset
        </button>
      </header>
      <div className={styles.body}>
        <div className={styles.stage} data-demo={kind}>
          <div className={styles.live}>
            <Demo key={revision} kind={kind} settings={settings} />
          </div>
        </div>
        <div className={styles.settings} role="group" aria-label="Playground settings">
          {choices[kind].map(choice)}
          {kind === 'progress' && (
            <label className={styles.range}>
              <span>Value <b>{settings.amount}%</b></span>
              <input
                type="range" min={progressValues[0]} max={progressValues.at(-1)} step={progressValues[1]}
                aria-label="Progress value" value={settings.amount}
                onChange={event => setSettings({ ...settings, amount: event.target.valueAsNumber })}
              />
            </label>
          )}
          {Object.entries(toggles[kind]).map(([key, label]) => (
            <label key={key} className={styles.option}>
              <input
                type="checkbox"
                checked={settings[key as keyof typeof settings] === true}
                onChange={event => setSettings({ ...settings, [key]: event.target.checked })}
              />
              {label}
            </label>
          ))}
        </div>
      </div>
      <div className={'code-panel ' + styles.source}>
        <div className="code-toolbar">
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={showCode}
            aria-controls={codeId}
            onClick={() => setShowCode(!showCode)}
          >
            <Icon name="code" size={16} /> {name}.tsx <Icon name="chevron" size={14} />
          </button>
          <CopyButton text={source} label={'Copy ' + kind + ' configuration'} />
        </div>
        <pre
          id={codeId}
          className={lines > 11 && !expanded ? styles.short : undefined}
          hidden={!showCode}
          tabIndex={0}
          aria-label={name + ' configuration'}
        >
          <code><Source code={source} /></code>
        </pre>
        {showCode && lines > 11 && (
          <button
            type="button"
            className={styles.expand}
            aria-controls={codeId}
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Show less' : `Show all ${lines} lines`}
            <Icon name="chevron" size={14} />
          </button>
        )}
      </div>
    </section>
  )
}
