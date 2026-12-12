const aliases: Record<string, string> = {
  dialog: 'modal popup',
  dropdown: 'menu actions',
  switch: 'toggle',
  installation: 'install npm pnpm yarn bun setup next vite react',
  theming: 'theme color dark density customize',
  input: 'text field email form',
  toast: 'notification snackbar',
}

function normalize(value: string) {
  return value.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/[\s_-]+/g, ' ').trim()
}

export function searchEntries<T extends { slug: string; name: string; group?: string }>(
  entries: T[],
  query: string,
  descriptions: Record<string, string> = {},
): T[] {
  const phrase = normalize(query)
  if (!phrase) return entries
  const words = phrase.split(' ')
  const compact = phrase.replaceAll(' ', '')
  return entries.flatMap(entry => {
    const name = normalize(entry.name)
    const slug = normalize(entry.slug)
    if ([name, slug].some(value => value.replaceAll(' ', '') === compact)) return [{ entry, rank: 0 }]
    const keywords = aliases[entry.slug] ?? ''
    if (keywords.split(' ').includes(phrase)) return [{ entry, rank: 1 }]
    const identity = name + ' ' + slug + ' ' + keywords
    const matches = (text: string) => words.every(word => text.includes(word))
    if (matches(identity)) return [{ entry, rank: 2 }]
    const group = identity + ' ' + normalize(entry.group ?? '')
    if (matches(group)) return [{ entry, rank: 3 }]
    const description = normalize(descriptions[entry.slug] ?? '')
    return matches(group + ' ' + description) ? [{ entry, rank: 4 }] : []
  }).sort((a, b) => a.rank - b.rank).map(result => result.entry)
}
