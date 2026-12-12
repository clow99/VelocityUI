import { pageExamples } from './navigation'
import { exampleComponents } from './exampleComponents'

const details: Record<string, { description: string; features: string[] }> = {
  login: {
    description:
      'Try signing in with sample details or test an invalid password.',
    features: ['Email sign-in', 'Validation', 'Sample data'],
  },
  register: {
    description:
      'Validate a pair of passwords and review the terms before signing up.',
    features: ['Password confirmation', 'Form feedback'],
  },
  'forgot-password': {
    description:
      'A guided recovery flow, from email request to a new password.',
    features: ['Multiple steps', 'Success states'],
  },
  dashboard: {
    description:
      'Filter recent orders, sort by amount and export the matching rows.',
    features: ['Metric cards', 'Order search', 'CSV & JSON'],
  },
  analytics: {
    description:
      'Explore performance with visual reports and date-range controls.',
    features: ['Charts', 'Date filters', 'Reports'],
  },
  ecommerce: {
    description:
      'Keep sales, recent orders, and product inventory in one clear view.',
    features: ['Sales metrics', 'Order history', 'Stock alerts'],
  },
  form: {
    description:
      'Choose a topic, write a message and set a preferred reply method.',
    features: ['Validation', 'Contact preferences'],
  },
  checkout: {
    description:
      'Compare delivery costs and review the total before placing a demo order.',
    features: ['Step-by-step flow', 'Order summary', 'Shipping'],
  },
  survey: {
    description:
      'Collect thoughtful feedback with a focused, multi-step questionnaire.',
    features: ['Progress', 'Choice inputs'],
  },
  'animated-backgrounds': {
    description:
      'Give your next landing page a little atmosphere and movement.',
    features: ['Live presets', 'Motion controls'],
  },
  landing: {
    description:
      'Introduce a product with a complete story, from features to pricing.',
    features: ['Feature sections', 'Pricing', 'FAQ'],
  },
  startup: {
    description:
      'A launch page with room for your product, your team, and your next users.',
    features: ['Product hero', 'Testimonials', 'Signup form'],
  },
  settings: {
    description:
      'Bring profile, notifications, and account preferences together.',
    features: ['Tabbed settings', 'Preferences'],
  },
  billing: {
    description:
      'Make plans, payment details, and past invoices easy to manage.',
    features: ['Plan selection', 'Invoices', 'Dialogs'],
  },
  profile: {
    description:
      'Put a person and their work in the spotlight with a detailed profile.',
    features: ['Identity', 'Activity', 'Skills'],
  },
  team: {
    description:
      'A home for your team, with member roles and invitation flows.',
    features: ['Member cards', 'Invitations', 'Roles'],
  },
  'direct-messages': {
    description:
      'Switch conversations, pick up a draft and react to a message.',
    features: ['Conversations', 'Attachments', 'Reactions'],
  },
  'ai-chat': {
    description:
      'A conversational workspace with suggested prompts and simulated streaming replies.',
    features: ['Prompt suggestions', 'Streaming', 'Typing states'],
  },
  'team-chat': {
    description:
      'Open a thread, react to an update and see who’s online.',
    features: ['Presence', 'Threads', 'Reactions'],
  },
}

export const examples = pageExamples.flatMap((group) =>
  group.pages.map((page) => ({
    ...page,
    category: group.label,
    components: exampleComponents[page.slug],
    ...details[page.slug],
    href: `/examples/${page.slug}`,
    preview: `/examples/previews/${page.slug}.webp`,
  })),
)
export type Example = (typeof examples)[number]

export function matchesExample(example: Example, query: string) {
  const text =
    `${example.name} ${example.slug} ${example.category} ${example.description} ${example.features.join(' ')} ${example.components.join(' ')}`.toLowerCase()
  return query
    .trim()
    .toLowerCase()
    .split(/[\s_-]+/)
    .every((word) => text.includes(word))
}
