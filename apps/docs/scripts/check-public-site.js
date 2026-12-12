// Run in an isolated playwright-cli session on a local production preview (see README).
async (page) => {
  const origin = page.url().split('/').slice(0, 3).join('/')
  if (!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin)) {
    throw new Error('Open the local docs preview first')
  }

  const check = (condition, message) => {
    if (!condition) throw new Error(`${page.url()} at ${page.viewportSize().width}px: ${message}`)
  }
  const resize = width => page.setViewportSize({ width, height: 844 })
  const visit = async path => {
    const response = await page.goto(origin + path)
    check(response?.ok(), `HTTP ${response?.status()}`)
    await page.evaluate(() => document.fonts.ready)
  }
  const button = name => page.getByRole('button', { name, exact: true })
  const fits = async locator => {
    await locator.first().waitFor({ state: 'visible' })
    const clipped = await locator.evaluateAll(nodes => nodes.filter(node => {
      const bounds = node.getBoundingClientRect()
      return bounds.left < -1 || bounds.right > innerWidth + 1 ||
        node.scrollWidth > node.clientWidth + 1
    }).map(node => node.textContent.trim().slice(0, 45)))
    check(!clipped.length, 'Clipped content: ' + clipped.join(', '))
  }
  let downloads = 0
  const download = async (trigger, filename, sample) => {
    const [file] = await Promise.all([
      page.waitForEvent('download', { timeout: 6000 }),
      trigger.click(),
    ])
    check(!await file.failure(), filename + ' download failed')
    check(file.suggestedFilename() === 'velocityui-' + filename, file.suggestedFilename())
    const text = decodeURIComponent(file.url().split(',')[1])
    check(text.includes(sample), 'Unexpected content in ' + filename)
    downloads++
    return text
  }

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => {
    localStorage.setItem('vui-docs-theme', 'default')
    localStorage.setItem('vui-docs-density', 'comfortable')
  })
  await resize(1440)
  await visit('/docs')
  const componentLinks = await page.locator('.catalog-card').evaluateAll(links => links.map(a => a.pathname))
  check(componentLinks.length > 0, 'Empty component catalog')
  const cards = page.locator('.catalog-grid .catalog-card')
  check(await cards.count() === componentLinks.length, 'Grid view missing')
  check(await cards.evaluateAll(links => links.every(link =>
    link.querySelector('.catalog-sample[aria-hidden="true"]')?.childElementCount &&
    !link.querySelector('input, select, button, a, [tabindex]'),
  )), 'Each card needs a non-interactive sample and a single link')
  for (const width of [320, 390, 768, 1440]) {
    await resize(width)
    await fits(cards)
    await fits(page.locator('.catalog-sample'))
  }
  const category = page.getByRole('group', { name: 'Component category' })
  await button('List view').click()
  await category.getByRole('button', { name: 'Chat' }).click()
  const search = page.getByRole('searchbox', { name: 'Search components', exact: true })
  await search.fill('chat window')
  await page.reload()
  const firstResult = page.locator('.catalog-list .catalog-card').first()
  await firstResult.waitFor()
  check(await firstResult.getAttribute('href') === '/docs/chatwindow', 'List filters lost on reload')
  await firstResult.click()
  await page.waitForURL('**/docs/chatwindow')
  await page.goBack()
  await firstResult.waitFor()
  check(await search.inputValue() === 'chat window', 'Query lost on Back')
  check(await category.getByRole('button', { name: 'Chat' }).getAttribute('aria-pressed') === 'true', 'Category lost on Back')
  await search.fill('no-such-component')
  check(await page.getByText('No components found', { exact: true }).isVisible(), 'Missing empty state')
  await button('Clear filters').click()
  await button('Grid view').click()
  check(await cards.count() === componentLinks.length, 'Clear filters did not restore all components')
  for (const [query, slug] of Object.entries({
    snackbar: 'toast', modal: 'dialog', 'chat window': 'chatwindow',
    'file upload': 'fileupload', toggle: 'switch', popup: 'dialog',
  })) {
    await page.getByRole('searchbox', { name: 'Search components', exact: true }).fill(query)
    await page.getByRole('searchbox', { name: 'Filter documentation' }).fill(query)
    await page.keyboard.press('Control+k')
    const dialog = page.getByRole('dialog', { name: 'Search documentation and examples' })
    await dialog.getByRole('searchbox').fill(query)
    for (const selector of ['.catalog-card', '.docs-sidebar nav a', '.search-result']) {
      const first = await page.locator(selector).first().getAttribute('href')
      check(first === '/docs/' + slug, `${selector} returned ${first} for "${query}"`)
    }
    if (query === 'snackbar') check(await dialog.getByRole('status').textContent() === '1 result', 'Pluralization')
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden', timeout: 1500 })
  }

  const playgrounds = ['button', 'input', 'select', 'dialog', 'table']
  for (const kind of playgrounds) {
    await visit('/docs/' + kind)
    const panel = page.locator('[data-playground="' + kind + '"]')
    const settings = panel.getByRole('group', { name: 'Playground settings' })
    const demo = panel.locator('[data-demo]')
    const code = panel.locator('pre')
    const original = await code.textContent()
    for (const width of [320, 390, 1440]) {
      await resize(width)
      await fits(panel)
      await fits(panel.locator('label, pre, button'))
    }
    await settings.getByLabel('Size').selectOption('lg')
    let expected
    if (kind === 'button') {
      check(!await settings.locator('option[value="soft"]').count(), 'Unreleased variant available to copy')
      await demo.getByRole('button', { name: 'Continue' }).click()
      await settings.getByLabel('Variant').selectOption('outline')
      await settings.getByLabel('Loading').check()
      check(await demo.getByRole('button').isDisabled(), 'Loading button must be disabled')
      expected = 'variant="outline" size="lg" loading'
    } else if (kind === 'input') {
      await demo.getByRole('textbox').fill('example')
      await settings.getByLabel('State').selectOption('error')
      await settings.getByLabel('Required').check()
      check(await demo.getByText('Enter a valid email address.').isVisible(), 'Error not visible')
      expected = 'error="Enter a valid email address."'
    } else if (kind === 'select') {
      await demo.getByRole('combobox').click()
      await page.getByRole('option', { name: 'Canada' }).click()
      await settings.getByLabel('State').selectOption('disabled')
      check(await demo.getByRole('combobox').isDisabled(), 'Select still enabled')
      expected = 'disabled'
    } else if (kind === 'dialog') {
      await settings.getByLabel('Close on backdrop').uncheck()
      await demo.getByRole('button', { name: 'Open dialog' }).click()
      const dialog = page.getByRole('dialog', { name: 'Confirm deletion' })
      await dialog.waitFor()
      await page.mouse.click(8, 8)
      check(await dialog.isVisible(), 'Backdrop closed a locked dialog')
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'hidden' })
      expected = 'closeOnOverlayClick={false}'
    } else {
      await resize(320)
      await fits(demo.getByRole('button'))
      await resize(1440)
      await settings.getByLabel('Striped').check()
      await settings.getByLabel('Bordered').check()
      await demo.getByRole('button', { name: 'Role' }).click()
      check(await demo.locator('th[aria-sort]').count() === 1, 'Sort not applied')
      expected = 'bordered'
    }
    const output = await code.textContent()
    check(output.startsWith("'use client'") && output.includes(expected) && output.includes('size="lg"'), 'Generated TSX mismatch')
    if (kind !== 'button') {
      await panel.getByRole('button', { name: /Show all \d+ lines/ }).click()
      check(await code.evaluate(el => el.scrollHeight <= el.clientHeight + 1), 'Expanded code is clipped')
      await panel.getByRole('button', { name: 'Show less' }).click()
    }
    // Capture the clipboard write in this isolated page without touching the system clipboard.
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async text => { window.playgroundCopy = text } },
      })
    })
    await panel.getByRole('button', { name: 'Copy ' + kind + ' configuration' }).click()
    check(await page.evaluate(() => window.playgroundCopy) === output, 'Copied code differs from the visible code')
    const toggle = panel.getByRole('button', { name: /\.tsx$/ })
    await toggle.click()
    check(!await code.isVisible(), 'Code did not collapse')
    await toggle.click()
    await panel.getByRole('button', { name: 'Reset' }).click()
    check(await code.textContent() === original, 'Reset did not restore the default code')
    if (kind === 'button') check(await demo.getByText('Click to test').isVisible(), 'Click count was kept')
    if (kind === 'input') check(await demo.getByRole('textbox').inputValue() === '', 'Input value was kept')
    if (kind === 'select') check(await demo.getByText('Select a country', { exact: true }).last().isVisible(), 'Country was kept')
    if (kind === 'table') check(!await demo.locator('[aria-sort]').count(), 'Sorting was kept')
  }
  const table = page.locator('#preview table').first()
  await table.getByRole('button', { name: 'Name' }).focus()
  await page.keyboard.press('Tab')
  check(await table.getByRole('button', { name: 'Role' }).evaluate(el => el === document.activeElement), 'Tab order')
  for (const [key, direction, first] of [['Enter', 'ascending', 'Bob Chen'], ['Space', 'descending', 'Carol Davis']]) {
    await page.keyboard.press(key)
    await table.locator(`th[aria-sort="${direction}"]`).waitFor()
    check(await table.locator('tbody td').first().innerText() === first, 'Incorrect sorting after ' + key)
  }
  await visit('/examples')
  check(await page.getByRole('contentinfo').count() === 1, 'Duplicate gallery footer')
  await resize(390)
  const gallerySearch = await page.getByRole('searchbox', { name: 'Search examples' }).boundingBox()
  check(gallerySearch && gallerySearch.y + gallerySearch.height < 844, 'Mobile gallery search below the first screen')
  const examples = await page.locator('main a[href^="/examples/"]').evaluateAll(
    links => [...new Set(links.map(a => a.pathname))],
  )
  check(examples.includes('/examples/dashboard') && examples.includes('/examples/team'), 'Missing demos')
  const titles = new Set()
  await resize(320)
  for (const path of examples) {
    await visit(path)
    const title = await page.title()
    check(!titles.has(title) && title.includes('VelocityUI'), 'Missing or duplicate title ' + title)
    titles.add(title)
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal scroll')
  }

  const actions = {
    dashboard: 'Export Report', ecommerce: 'Export CSV', analytics: 'Export CSV',
    team: 'Invite member', startup: 'Join waitlist',
  }
  for (const density of ['comfortable', 'spacious']) {
    await page.evaluate(value => localStorage.setItem('vui-docs-density', value), density)
    for (const [slug, name] of Object.entries(actions)) {
      await visit('/examples/' + slug)
      await page.locator('html.vui-density-' + density).waitFor()
      for (const width of [320, 390, 430, 1440]) {
        await resize(width)
        await fits(button(name))
        if (slug === 'team') await fits(page.getByText('Bob Smith', { exact: true }))
        if (slug === 'analytics') await fits(page.getByRole('tablist'))
        if (slug === 'dashboard' || slug === 'ecommerce') {
          const orders = page.getByRole('table', { name: 'Recent orders' })
          await fits(orders)
          const values = orders.locator('tbody th, tbody td:nth-last-child(2)')
          await fits(values)
          check(await values.evaluateAll(cells => cells.every(cell => {
            const range = document.createRange()
            range.selectNodeContents(cell)
            return range.getClientRects().length === 1
          })), 'Split order ID or amount')
        }
      }
    }
  }
  await page.evaluate(() => localStorage.setItem('vui-docs-density', 'comfortable'))
  await resize(390)
  await visit('/examples/dashboard')
  const contrast = await page.locator('.trend-gain, .trend-loss').evaluateAll(labels => {
    const ctx = document.createElement('canvas').getContext('2d')
    const luminance = color => {
      ctx.fillStyle = color
      ctx.fillRect(0, 0, 1, 1)
      const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, byte => {
        const v = byte / 255
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    return labels.map(label => {
      let surface = label
      while (getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)') surface = surface.parentElement
      const bg = luminance(getComputedStyle(surface).backgroundColor)
      const fg = luminance(getComputedStyle(label).color)
      return +((Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05)).toFixed(2)
    })
  })
  check(contrast.length === 4 && Math.min(...contrast) >= 4.5, 'Trend contrast ' + contrast)
  const report = page.getByRole('dialog', { name: 'Export Report' })
  for (const format of ['csv', 'json']) {
    await button('Export Report').click()
    const picker = report.getByRole('combobox')
    await picker.click()
    await page.getByRole('option', { name: new RegExp(format, 'i') }).click()
    const content = await download(button('Export'), 'orders.' + format, '#ORD-005')
    const count = format === 'csv' ? content.split('\r\n').length - 1 : JSON.parse(content).length
    check(count === 5 && content.includes('$120.00'), 'Missing order data')
    await report.waitFor({ state: 'hidden' })
  }
  await visit('/examples/analytics')
  await download(button('Export CSV'), 'analytics-chart-7d.csv', '"Mon","14200","38100"')
  await page.getByRole('tab', { name: 'Pages' }).click()
  await download(button('Export CSV'), 'analytics-pages-7d.csv', '"/home","48210"')
  await page.getByRole('tab', { name: 'Sources' }).click()
  await download(button('Export CSV'), 'analytics-sources-7d.csv', '"Organic Search","54200"')
  await page.getByRole('tab', { name: 'Traffic' }).click()
  await page.getByRole('combobox', { name: 'Analytics period' }).click()
  await page.getByRole('option', { name: 'Last 30 days' }).click()
  await page.getByRole('img', { name: 'Mon: 56800 visitors, 152400 page views' }).waitFor()
  await download(button('Export CSV'), 'analytics-chart-30d.csv', '"Mon","56800","152400"')
  await visit('/examples/ecommerce')
  await download(button('Export CSV'), 'store-orders-month.csv', '"#5091","Emma Wilson"')
  await page.getByRole('tab', { name: 'Top Products' }).click()
  await download(button('Export CSV'), 'store-products-month.csv', '"Wireless Headphones","312"')
  await page.getByRole('combobox', { name: 'Sales period' }).click()
  await page.getByRole('option', { name: 'This week' }).click()
  await download(button('Export CSV'), 'store-products-week.csv', '"Wireless Headphones","78"')
  await page.getByRole('tab', { name: 'Recent Orders' }).click()
  const week = await download(button('Export CSV'), 'store-orders-week.csv', '"#5090","James Lee"')
  const visible = await page.getByRole('rowheader').count()
  check(visible === 2 && week.split('\r\n').length === visible + 1, 'Wrong weekly order count')

  await resize(320)
  for (const path of componentLinks) {
    await visit(path)
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal scroll')
    const props = page.locator('.props-table')
    if (await props.count()) await fits(props.locator('tbody tr, tbody th, tbody td'))
    if (path === '/docs/animatedbackground') await fits(page.locator('#preview button'))
  }
  await resize(1440)
  await visit('/docs')
  return { componentPages: componentLinks.length, playgrounds: playgrounds.length, uniqueExamples: titles.size, trendContrast: contrast, downloads }
}
