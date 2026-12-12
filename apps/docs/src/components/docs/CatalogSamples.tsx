import type { ReactNode } from 'react'
import { Avatar, Badge, Progress } from '@velocityuikit/velocityui'
import { Icon } from '@/components/Icon'
import styles from './CatalogSamples.module.css'

// Samples belong to the card link. Use decorative shapes for interactive controls
// so every card has exactly one accessible action, even with JavaScript disabled.
function sample(caption: string, preview: ReactNode) {
  return { caption, preview }
}

function Person({ detail, name = 'Maya Chen' }: { detail: string; name?: string }) {
  return (
    <span className={styles.person}>
      <Avatar name={name} size="sm" status="online" />
      <span><strong>{name}</strong><small>{detail}</small></span>
    </span>
  )
}

const check = <Icon name="check" size={14} />
const down = <Icon name="chevron" size={15} style={{ transform: 'rotate(90deg)' }} />
const close = <Icon name="close" size={13} />
const send = <span className={styles.action}><Icon name="arrow" size={14} /></span>
const dots = <span className={styles.dots}><i /><i /><i /></span>

export const catalogSamples: Record<string, ReturnType<typeof sample>> = {
  button: sample('Trigger an action.', <>
    <span className={styles.primary}>Save changes {check}</span>
    <span className={styles.secondary}>Cancel</span>
  </>),
  checkbox: sample('Choose one or more options.', <span className={styles.stack}>
    <span className={styles.row}><i className={styles.checked}>{check}</i>Email updates</span>
    <span className={styles.row}><i className={styles.box} />Weekly digest</span>
  </span>),
  fileupload: sample('Drop files or browse for them.', <span className={styles.upload}>
    <Icon name="upload" size={19} /> Drop files here
  </span>),
  input: sample('Collect a single line of text.', <span className={styles.field}>
    <Icon name="search" size={15} />Search projects<span className={styles.caret} />
  </span>),
  numberinput: sample('Adjust a numeric value.', <span className={styles.number}>
    <span>−</span><b>12</b><Icon name="plus" size={15} />
  </span>),
  radiogroup: sample('Pick one option from a set.', <span className={styles.stack}>
    <span className={styles.row}><i className={styles.selected} />Monthly</span>
    <span className={styles.row}><i className={styles.radio} />Annual<Badge size="sm" variant="success">Save 20%</Badge></span>
  </span>),
  select: sample('Choose from a dropdown.', <span className={styles.field}>
    <Icon name="layers" size={15} />Design team<span className="ml-auto">{down}</span>
  </span>),
  slider: sample('Set a value along a range.', <span className={styles.row}>
    <span className={styles.slider}><i /></span>65%
  </span>),
  switch: sample('Turn a setting on or off.', <span className={styles.row}>
    <span className={styles.switch} />Notifications
  </span>),
  textarea: sample('Collect multiple lines of text.', <span className={styles.textarea}>
    Share your feedback…<span className="self-end text-[10px]">0 / 240</span>
  </span>),
  avatar: sample('Show a person and their status.', <>
    <Avatar name="Alex Morgan" status="online" /><Avatar name="Lisa Grey" status="away" /><Avatar name="Sam Rivera" />
  </>),
  badge: sample('Highlight a status or count.', <>
    <Badge variant="success" dot>Live</Badge><Badge variant="warning">Pending</Badge><Badge>Draft</Badge>
  </>),
  emptystate: sample('Guide people when a view is empty.', <span className={styles.center}>
    <Icon name="layers" size={25} /><strong>No projects yet</strong><small>Start your first project</small>
  </span>),
  skeleton: sample('Reserve space while content loads.', <span className={styles.skeleton}><i /><span><b /><b /></span></span>),
  table: sample('Compare and sort rows of data.', <span className={styles.table}>
    <strong>Project</strong><strong>Tasks ↓</strong><span>Atlas</span><span>24</span><span>Orbit</span><span>16</span>
  </span>),
  tag: sample('Label or remove a selection.', <>
    <span className={styles.chip}>Design {close}</span><span className={styles.chip}>React {close}</span>
  </>),
  title: sample('Set a heading and its size.', <span className={styles.headline}>Project overview</span>),
  animatedbackground: sample('Layer content over animated art.', <span className={styles.backdrop}><strong>Welcome back</strong></span>),
  card: sample('Group related content and actions.', <span className={styles.card}>
    <span className={styles.row}><Icon name="layers" size={15} /><strong>Design system</strong></span>
    <small>12 tasks completed</small><Progress value={75} size="sm" />
  </span>),
  divider: sample('Separate sections of content.', <span className={styles.divider}>OR</span>),
  gradientorbs: sample('Add soft fields of color.', <span className={styles.orbs} />),
  gridglow: sample('Add a grid with a soft glow.', <span className={styles.glow} />),
  alert: sample('Flag an issue or confirm a change.', <span className={styles.alert}>
    <Icon name="shield" size={17} />Email verified
  </span>),
  progress: sample('Show how much work is done.', <span className={styles.progress}>
    <span className="flex justify-between">Uploading <b>72%</b></span><Progress value={72} size="sm" />
  </span>),
  spinner: sample('Show that work is in progress.', <span className={styles.row}><i className={styles.spinner} />Loading…</span>),
  toast: sample('Give brief feedback after an action.', <span className={styles.toast}>
    <i className={styles.action}>{check}</i>Changes saved {close}
  </span>),
  accordion: sample('Expand and collapse sections.', <span className={styles.menu}>
    <span>Account {down}</span><span>Billing {down}</span>
  </span>),
  breadcrumb: sample('Show the path to the current page.', <span className={styles.row}>
    Projects <Icon name="chevron" size={12} /> <strong>Atlas</strong>
  </span>),
  pagination: sample('Move between pages of results.', <span className={styles.row}>
    <Icon name="chevron" size={13} style={{ transform: 'rotate(180deg)' }} />1<span className={styles.action}>2</span>3<Icon name="chevron" size={13} />
  </span>),
  stepper: sample('Track a multi-step process.', <span className={styles.steps}>
    <i>{check}</i><i>2</i><i>3</i>
  </span>),
  tabs: sample('Switch between related views.', <span className={styles.tabs}>
    <b>Overview</b><span>Activity</span><span>Team</span>
  </span>),
  dialog: sample('Ask for a decision in a modal.', <span className={styles.card}>
    <strong>Save changes?</strong>
    <span className="flex items-center justify-end gap-3">Cancel <span className={styles.primary}>Save</span></span>
  </span>),
  dropdown: sample('Group actions in a menu.', <span className={styles.menu}>
    <span><Icon name="copy" size={13} /> Duplicate</span><span><Icon name="external" size={13} /> Open</span>
  </span>),
  popover: sample('Show details next to a trigger.', <span className={styles.popover}><Person detail="Product design" /></span>),
  tooltip: sample('Explain a control on hover or focus.', <span className={styles.center}>
    <span className={styles.tooltip}>Copy link</span><Icon name="copy" size={16} />
  </span>),
  chatbubble: sample('Display a single message.', <span className={styles.message}>Looks good to me!</span>),
  chatinput: sample('Compose and send a message.', <span className={styles.field}>Type a message…<span className="ml-auto">{send}</span></span>),
  chatlist: sample('Browse recent conversations.', <span className={styles.conversations}>
    <Person detail="Ready for review" /><Person name="Alex Morgan" detail="See you at 10" />
  </span>),
  chatwindow: sample('Combine messages and a composer.', <span className={styles.chat}>
    <span>Ready?</span><span>Let’s go!</span><i>Message… <Icon name="arrow" size={11} /></i>
  </span>),
  chatheader: sample('Identify the active conversation.', <span className={styles.toast}>
    <Person detail="Online" />{dots}
  </span>),
  typingindicator: sample('Show when someone is typing.', <span className={styles.row}>{dots}Maya is typing</span>),
  chattimestamp: sample('Group messages by time.', <span className={styles.divider}>Today, 9:41 AM</span>),
  chatreaction: sample('Add reactions to a message.', <>
    <span className={styles.chip}>🎉 4</span><span className={styles.chip}>👍 2</span><Icon name="plus" size={15} />
  </>),
  chatattachment: sample('Preview a shared file.', <span className={styles.toast}>
    <Icon name="book" size={18} /><span><strong>Brief.pdf</strong><small>248 KB</small></span>
  </span>),
  chatstatus: sample('Show availability at a glance.', <>
    <Badge variant="success" dot>Online</Badge><Badge variant="warning" dot>Away</Badge>
  </>),
  chatthread: sample('Group replies to a message.', <span className={styles.row}>
    <span className="flex -space-x-2"><Avatar name="Alex Morgan" size="xs" /><Avatar name="Sam Rivera" size="xs" /></span>
    <strong>3 replies</strong><Icon name="chevron" size={13} />
  </span>),
}
