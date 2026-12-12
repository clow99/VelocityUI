import Link from 'next/link'
import { Fragment } from 'react'
import { Icon } from '@/components/Icon'
import { docsComponents } from '@/lib/navigation'
import { examples } from '@/lib/examples'
import { notFound } from 'next/navigation'
import { componentDocs, exampleSource } from '@/lib/componentDocs'
import { docsVersion } from '@/lib/release'
import { PropsTable } from '@/components/docs/PropsTable'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { ButtonRecipes } from '@/components/docs/ButtonPlayground'
import { Playground } from '@/components/docs/Playground'
import { isPlayground } from '@/lib/playgrounds'
import { InputPreview } from '@/components/docs/previews/InputPreview'
import { TitlePreview } from '@/components/docs/previews/TitlePreview'
import { BadgePreview } from '@/components/docs/previews/BadgePreview'
import { CardPreview } from '@/components/docs/previews/CardPreview'
import { AnimatedBackgroundPreview } from '@/components/docs/previews/AnimatedBackgroundPreview'
import { TextareaPreview } from '@/components/docs/previews/TextareaPreview'
import { SelectPreview } from '@/components/docs/previews/SelectPreview'
import { CheckboxPreview } from '@/components/docs/previews/CheckboxPreview'
import { RadioGroupPreview } from '@/components/docs/previews/RadioGroupPreview'
import { SwitchPreview } from '@/components/docs/previews/SwitchPreview'
import { AlertPreview } from '@/components/docs/previews/AlertPreview'
import { TabsPreview } from '@/components/docs/previews/TabsPreview'
import { AccordionPreview } from '@/components/docs/previews/AccordionPreview'
import { TooltipPreview } from '@/components/docs/previews/TooltipPreview'
import { DividerPreview } from '@/components/docs/previews/DividerPreview'
import { SpinnerPreview } from '@/components/docs/previews/SpinnerPreview'
import { SkeletonPreview } from '@/components/docs/previews/SkeletonPreview'
import { ProgressPreview } from '@/components/docs/previews/ProgressPreview'
import { ToastPreview } from '@/components/docs/previews/ToastPreview'
import { AvatarPreview } from '@/components/docs/previews/AvatarPreview'
import { TagPreview } from '@/components/docs/previews/TagPreview'
import { EmptyStatePreview } from '@/components/docs/previews/EmptyStatePreview'
import { BreadcrumbPreview } from '@/components/docs/previews/BreadcrumbPreview'
import { PaginationPreview } from '@/components/docs/previews/PaginationPreview'
import { StepperPreview } from '@/components/docs/previews/StepperPreview'
import { PopoverPreview } from '@/components/docs/previews/PopoverPreview'
import { DropdownPreview } from '@/components/docs/previews/DropdownPreview'
import { SliderPreview } from '@/components/docs/previews/SliderPreview'
import { NumberInputPreview } from '@/components/docs/previews/NumberInputPreview'
import { FileUploadPreview } from '@/components/docs/previews/FileUploadPreview'
import { GradientOrbsPreview } from '@/components/docs/previews/GradientOrbsPreview'
import { GridGlowPreview } from '@/components/docs/previews/GridGlowPreview'
import { ChatBubblePreview } from '@/components/docs/previews/ChatBubblePreview'
import { ChatInputPreview } from '@/components/docs/previews/ChatInputPreview'
import { ChatListPreview } from '@/components/docs/previews/ChatListPreview'
import { ChatWindowPreview } from '@/components/docs/previews/ChatWindowPreview'
import { ChatHeaderPreview } from '@/components/docs/previews/ChatHeaderPreview'
import { TypingIndicatorPreview } from '@/components/docs/previews/TypingIndicatorPreview'
import { ChatTimestampPreview } from '@/components/docs/previews/ChatTimestampPreview'
import { ChatReactionPreview } from '@/components/docs/previews/ChatReactionPreview'
import { ChatAttachmentPreview } from '@/components/docs/previews/ChatAttachmentPreview'
import { ChatStatusPreview } from '@/components/docs/previews/ChatStatusPreview'
import { ChatThreadPreview } from '@/components/docs/previews/ChatThreadPreview'

const previewMap: Record<string, React.ComponentType> = {
  button: ButtonRecipes,
  input: InputPreview,
  title: TitlePreview,
  badge: BadgePreview,
  card: CardPreview,
  animatedbackground: AnimatedBackgroundPreview,
  textarea: TextareaPreview,
  select: SelectPreview,
  checkbox: CheckboxPreview,
  radiogroup: RadioGroupPreview,
  switch: SwitchPreview,
  alert: AlertPreview,
  tabs: TabsPreview,
  accordion: AccordionPreview,
  tooltip: TooltipPreview,
  divider: DividerPreview,
  spinner: SpinnerPreview,
  skeleton: SkeletonPreview,
  progress: ProgressPreview,
  toast: ToastPreview,
  avatar: AvatarPreview,
  tag: TagPreview,
  emptystate: EmptyStatePreview,
  breadcrumb: BreadcrumbPreview,
  pagination: PaginationPreview,
  stepper: StepperPreview,
  popover: PopoverPreview,
  dropdown: DropdownPreview,
  slider: SliderPreview,
  numberinput: NumberInputPreview,
  fileupload: FileUploadPreview,
  gradientorbs: GradientOrbsPreview,
  gridglow: GridGlowPreview,
  chatbubble: ChatBubblePreview,
  chatinput: ChatInputPreview,
  chatlist: ChatListPreview,
  chatwindow: ChatWindowPreview,
  chatheader: ChatHeaderPreview,
  typingindicator: TypingIndicatorPreview,
  chattimestamp: ChatTimestampPreview,
  chatreaction: ChatReactionPreview,
  chatattachment: ChatAttachmentPreview,
  chatstatus: ChatStatusPreview,
  chatthread: ChatThreadPreview,
}

export function generateStaticParams() {
  return Object.keys(componentDocs).map((slug) => ({ component: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ component: string }> }) {
  const { component } = await params
  const doc = componentDocs[component]
  if (!doc) return {}
  return {
    title: `${doc.name} — VelocityUI`,
    description: doc.description,
  }
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ component: string }>
}) {
  const { component } = await params
  const doc = componentDocs[component]
  if (!doc) notFound()

  const Preview = previewMap[component]
  const demos = examples.filter(example => example.components.includes(doc.name))
  const index = docsComponents.findIndex((c) => c.slug === component)
  const previous = docsComponents[index - 1]
  const next = docsComponents[index + 1]

  return (
    <article className="max-w-3xl">
      <div className="mb-8">
        <nav className="doc-breadcrumb" aria-label="Breadcrumb">
          <Link href="/docs">Components</Link>
          <Icon name="chevron" size={12} />
          <span>{doc.name}</span>
        </nav>
        <h1 className="break-words text-4xl font-extrabold tracking-tight text-vui-text">
          {doc.name.split(/(?<=[a-z])(?=[A-Z])/).map((part, index) => (
            <Fragment key={index}>{index > 0 && <wbr />}{part}</Fragment>
          ))}
        </h1>
        <p className="mt-3 text-lg text-vui-text-subtle leading-relaxed">{doc.description}</p>
        <div className="doc-resource-links">
          <a href={`https://github.com/clow99/VelocityUI/tree/main/packages/velocityui/src/components/${doc.name}`} target="_blank" rel="noreferrer">
            <Icon name="code" size={15} />View source<Icon name="external" size={13} />
          </a>
          <Link href="/docs/installation">Installation<Icon name="arrow" size={13} /></Link>
          {demos.length > 0 && (
            <Link href={`/examples?component=${doc.name}`}>
              <Icon name="layers" size={15} />{demos.length} page example{demos.length > 1 ? 's' : ''}
              <Icon name="arrow" size={13} />
            </Link>
          )}
        </div>
      </div>

      <nav className="doc-section-links" aria-label="On this page">
        {['Preview', 'Import', 'Props', 'Examples', 'Theming'].map((label) => (
          <a key={label} href={'#' + label.toLowerCase()}>
            {label}
          </a>
        ))}
      </nav>

      {isPlayground(component) ? (
        <section id="preview" className="mb-10">
          <Playground key={component} kind={component} name={doc.name} />
          {component === 'select' && (
            <p className="mt-3 text-xs leading-relaxed text-vui-text-muted">
              This preview shows the new menu. The same TSX uses a native select in npm {docsVersion}.
            </p>
          )}
          {component === 'table' && (
            <p className="mt-3 text-xs leading-relaxed text-vui-text-muted">
              Try Enter or Space on a column heading. Keyboard sorting, rowHeader, getRowKey and emptyMessage are development features.
            </p>
          )}
          {Preview && (
            <details className="preview-recipes">
              <summary>{doc.previewNote ? 'Development preview' : `More ${doc.name} examples`}</summary>
              {doc.previewNote && <p>{doc.previewNote} The playground above uses the npm {docsVersion} API.</p>}
              <Preview />
            </details>
          )}
        </section>
      ) : Preview && (
        <section id="preview" className="mb-10">
          <div className="preview-panel">
            <div className="preview-toolbar">
              <h2>
                <span className="status-dot" />
                {doc.previewNote ? 'Development preview' : 'Live preview'}
              </h2>
              <Link href="/docs/theming">Customize theme</Link>
            </div>
            {doc.previewNote && (
              <p className="mb-4 text-sm text-vui-text-muted">
                {doc.previewNote} <a className="underline" href="#examples">Examples for npm {docsVersion}</a>
              </p>
            )}
            <Preview />
          </div>
        </section>
      )}

      <section id="import" className="mb-10">
        <h2 className="mb-3 text-lg font-semibold text-vui-text">Import</h2>
        <CodeBlock code={doc.importLine} language="tsx" />
      </section>

      <section id="props" className="mb-10">
        <h2 className="mb-3 text-lg font-semibold text-vui-text">Props</h2>
        <PropsTable rows={doc.props} />
      </section>

      <section id="examples" className="mb-10">
        <h2 className="mb-3 text-lg font-semibold text-vui-text">Examples <span className="text-sm font-normal text-vui-text-muted">· npm {docsVersion}</span></h2>
        <div className="flex flex-col gap-8">
          {doc.examples.map((example) => (
            <div key={example.title}>
              <h3 className="mb-1 text-base font-semibold text-vui-text">{example.title}</h3>
              {example.description && (
                <p className="mb-3 text-sm text-vui-text-subtle">{example.description}</p>
              )}
              <CodeBlock code={exampleSource(example.code)} language="tsx" />
            </div>
          ))}
        </div>
      </section>

      <section id="theming" className="mb-10">
        <h2 className="mb-3 text-lg font-semibold text-vui-text">Theming</h2>
        <p className="mb-4 text-sm text-vui-text-subtle leading-relaxed">
          Apply a named theme class to{' '}
          <code className="rounded bg-vui-surface-muted px-1.5 py-0.5 font-mono text-xs text-vui-primary">
            {'<body>'}
          </code>{' '}
          or any parent element. All VelocityUI components inside that element will automatically
          adopt its colors, shadows, and effects. Combine with a density modifier for complete
          control:
        </p>
        <CodeBlock
          language="html"
          code={`/* Pick any named theme */
<body class="vui-theme-ocean">

/* Add a density modifier (optional) */
<body class="vui-theme-midnight vui-density-compact">
<body class="vui-theme-construction vui-density-spacious">

/* Available themes */
/* default  midnight  ocean  dark-cyan  tangerine */
/* construction  glass  soft  high-contrast  monochrome-red */

/* Available densities */
/* vui-density-compact  vui-density-comfortable  vui-density-spacious */`}
        />
      </section>
      <nav className="doc-pagination" aria-label="Component pagination">
        {previous ? (
          <Link href={'/docs/' + previous.slug}>
            <Icon name="arrow" size={16} style={{ transform: 'rotate(180deg)' }} />
            {previous.name}
          </Link>
        ) : (
          <Link href="/docs">All components</Link>
        )}
        {next && (
          <Link href={'/docs/' + next.slug}>
            {next.name}
            <Icon name="arrow" size={16} />
          </Link>
        )}
      </nav>
    </article>
  )
}
