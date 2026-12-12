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
  const download = async (trigger, filename, sample, prefix = 'velocityui-') => {
    const [file] = await Promise.all([
      page.waitForEvent('download', { timeout: 6000 }),
      trigger.click(),
    ])
    check(!await file.failure(), filename + ' download failed')
    check(file.suggestedFilename() === prefix + filename, file.suggestedFilename())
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

  await visit('/docs')
  await page.getByRole('button', { name: /Playgrounds \(/ }).click()
  await page.reload()
  await page.getByRole('button', { name: /Playgrounds \(/, pressed: true }).waitFor()
  const playgrounds = await cards.evaluateAll(links => links.map(a => a.pathname.split('/').pop()))
  check(playgrounds.length === 14, 'Unexpected playground count')
  // Keep Table last for the keyboard sorting checks below.
  for (const kind of [...playgrounds.filter(kind => kind !== 'table'), 'table']) {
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
    if (kind !== 'tabs') await settings.getByLabel('Size').selectOption('lg')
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
    } else if (kind === 'tabs') {
      await settings.getByLabel('Variant').selectOption('boxed')
      await demo.getByRole('tab', { name: 'Team' }).click()
      await settings.getByLabel('Disable Team tab').check()
      check(await demo.getByRole('tab', { selected: true }).innerText() === 'Tasks', 'Disabled tab is active')
      expected = 'variant="boxed"'
    } else if (kind === 'badge') {
      await settings.getByLabel('Variant').selectOption('warning')
      check(await demo.getByText('Pending').isVisible(), 'Wrong badge label')
      expected = 'variant="warning"'
    } else if (kind === 'avatar') {
      await settings.getByLabel('Shape').selectOption('square')
      expected = 'shape="square"'
    } else if (kind === 'progress') {
      await settings.getByRole('slider').press('End')
      check(await demo.getByRole('progressbar').getAttribute('aria-valuenow') === '100', 'Progress value')
      expected = 'value={100}'
    } else if (kind === 'radiogroup') {
      await settings.getByLabel('Layout').selectOption('horizontal')
      await demo.getByText('Annual').click()
      check(await demo.getByRole('radio', { name: 'Annual' }).isChecked(), 'Plan selection')
      expected = 'orientation="horizontal"'
    } else if (kind === 'textarea') {
      await settings.getByLabel('State').selectOption('error')
      expected = 'error="Add a few more details."'
    } else if (['slider', 'switch', 'checkbox'].includes(kind)) {
      const input = demo.getByRole(kind)
      await input.press(kind === 'slider' ? 'ArrowRight' : 'Space')
      if (kind === 'slider') check(await input.inputValue() === '70', 'Slider keyboard change')
      else check(await input.isChecked(), 'Toggle ' + kind)
      await settings.getByLabel('Disabled').check()
      check(await input.isDisabled(), 'Still enabled ' + kind)
      expected = 'disabled'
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
    check(output.startsWith("'use client'") && output.includes(expected) && (kind === 'tabs' || output.includes('size="lg"')), 'Generated TSX mismatch')
    if (output.split('\n').length > 11) {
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
  check(await page.locator('main a[href^="/examples/"]').count() === examples.length, 'Duplicate gallery cards')
  const filter = page.getByRole('combobox', { name: 'Filter by component' })
  await filter.selectOption('Table')
  await button('List view').click()
  await page.reload()
  await page.getByRole('button', { name: 'List view', pressed: true }).waitFor()
  check(await filter.inputValue() === 'Table', 'Component filter lost')
  check(await page.locator('main a[href^="/examples/"]').count() === 2, 'Table example match')
  await page.getByRole('searchbox', { name: 'Search examples' }).fill('overview')
  await page.locator('main a[href="/examples/dashboard"]').click()
  await page.locator('.example-info summary').click()
  await page.getByRole('navigation', { name: 'Components used in this example' }).getByText('Table', { exact: true }).click()
  await page.waitForURL('**/docs/table')
  await page.getByRole('link', { name: '2 page examples' }).click()
  await page.waitForURL('**/examples?component=Table')
  await button('Clear filters').click()
  check(await page.locator('main a[href^="/examples/"]').count() === examples.length, 'Gallery reset')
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
  await page.getByRole('combobox', { name: 'Order status' }).click()
  await page.getByRole('option', { name: 'Completed' }).click()
  await page.getByRole('combobox', { name: 'Sort orders' }).click()
  await page.getByRole('option', { name: 'Highest amount' }).click()
  check((await page.getByRole('rowheader').allTextContents()).join() === '#ORD-003,#ORD-001,#ORD-005', 'Filtered order sort')
  await button('Export Report').click()
  const filtered = JSON.parse(await download(button('Export'), 'orders.json', '#ORD-003'))
  check(filtered.length === 3 && filtered[0].Amount === '$345.00', 'Incorrect filtered JSON')
  const orderSearch = page.getByRole('searchbox', { name: 'Search orders' })
  await orderSearch.fill('absent')
  check(await button('Export Report').isDisabled(), 'Empty export')
  await button('Reset filters').click()
  check(await page.getByRole('rowheader').count() === 5, 'Order reset')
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
  await orderSearch.fill('hub')
  const usb = await download(button('Export CSV'), 'store-orders-month.csv', 'USB-C Hub')
  check(usb.split('\r\n').length === 2, 'Incorrect filtered CSV')
  await button('Reset filters').click()
  await page.getByRole('tab', { name: 'Top Products' }).click()
  await download(button('Export CSV'), 'store-products-month.csv', '"Wireless Headphones","312"')
  await page.getByRole('combobox', { name: 'Sales period' }).click()
  await page.getByRole('option', { name: 'This week' }).click()
  await download(button('Export CSV'), 'store-products-week.csv', '"Wireless Headphones","78"')
  await page.getByRole('tab', { name: 'Recent Orders' }).click()
  const week = await download(button('Export CSV'), 'store-orders-week.csv', '"#5090","James Lee"')
  const visible = await page.getByRole('rowheader').count()
  check(visible === 2 && week.split('\r\n').length === visible + 1, 'Wrong weekly order count')

  await visit('/examples/checkout')
  await button('Fill sample details').click()
  await page.getByText(/Express \(2/).click()
  await button('Continue to Payment').click()
  await page.getByText('PayPal', { exact: true }).click()
  check(!await page.getByLabel('Demo card number').count(), 'Card shown for wallet')
  await button('Review Order').click()
  await fits(button('Simulate order · $250.81'))
  await button('Back').click()
  check(await page.getByRole('radio', { name: 'PayPal' }).isChecked(), 'Wallet lost')
  await button('Back').click()
  check(await page.getByLabel('First name').inputValue() === 'Maya', 'Address lost')
  await button('Continue to Payment').click()
  await button('Review Order').click()
  await button('Simulate order · $250.81').click()
  await button('Start over').click()
  check(await page.getByLabel('First name').inputValue() === '', 'Checkout reset')

  await visit('/examples/login')
  await button('Fill sample details').click()
  await button('Sign in').click()
  await button('Try again').click()
  await page.getByRole('link', { name: 'Forgot password?' }).click()
  await page.waitForURL('**/examples/forgot-password')

  await visit('/examples/profile')
  await button('Edit profile').click()
  await page.getByLabel('Display name').fill('Maya Example')
  await page.getByLabel('Bio', { exact: true }).fill('Building accessible apps.')
  await button('Save changes').click()
  await page.getByRole('heading', { name: 'Maya Example' }).waitFor()
  await page.getByText('Building accessible apps.').waitFor()

  await visit('/examples/settings')
  const firstName = page.getByLabel('First name')
  await firstName.fill('Maya')
  await button('Save changes').click()
  await page.getByText('Settings saved successfully.').waitFor()
  await firstName.fill('Draft')
  await button('Cancel').click()
  check(await firstName.inputValue() === 'Maya', 'Settings did not revert to the last save')

  await visit('/examples/team')
  await button('Invite member').click()
  const email = page.getByLabel('Email address')
  await email.fill('BOB@example.com')
  await button('Add member').click()
  await page.getByText('This address is already on the team.').waitFor()
  await email.fill('maya@example.com')
  await button('Add member').click()
  await button('Done').click()
  await page.getByRole('tab', { name: 'Members (6)' }).waitFor()
  await page.getByText('maya@example.com', { exact: true }).waitFor()

  await visit('/examples/billing')
  await button('Update').click()
  await button('Mastercard ending in 1234').click()
  await page.getByText('Mastercard ending in 1234', { exact: true }).waitFor()
  await button('Switch to Enterprise').click()
  await button('Confirm switch').click()
  await button('Switch to Pro').waitFor()
  await download(page.getByRole('link', { name: 'Download receipt for INV-2026-03' }), 'INV-2026-03.txt', 'Amount paid: $29.00', '')

  await visit('/examples/form')
  const subject = page.getByRole('combobox', { name: /Subject/ })
  await subject.click()
  await page.getByRole('option', { name: 'Billing' }).click()
  await page.getByText('Phone', { exact: true }).last().click()
  const phone = page.getByPlaceholder('+1 (555) 000-0000')
  check(await phone.evaluate(input => input.required), 'Missing phone validation')
  await button('Clear').click()
  check(await subject.innerText() === 'Select a topic...', 'Subject not reset')
  check(!await phone.evaluate(input => input.required), 'Phone validation not reset')

  await visit('/examples/survey')
  await page.getByRole('slider').press('Home')
  await button('Next').click()
  check(await button('Next').isDisabled(), 'Missing required answer')
  await page.getByText('Definitely would', { exact: true }).click()
  await button('Next').click()
  await page.getByText('Weekly', { exact: true }).click()
  await page.getByText('Accessibility', { exact: true }).first().click()
  await button('Next').click()
  await button('Submit survey').click()
  await page.getByText('You rated your experience 0 out of 10.').waitFor()
  await button('Submit another response').click()
  check(await page.getByRole('slider').inputValue() === '8', 'Survey response not reset')

  await visit('/examples/team-chat')
  await button('Preview dashboard.webp').click()
  const preview = page.getByRole('dialog', { name: 'dashboard.webp' })
  await preview.getByRole('img').waitFor()
  await page.keyboard.press('Escape')
  await preview.waitFor({ state: 'hidden' })
  await download(button('Download chat-checklist.txt'), 'chat-checklist.txt', 'Expand a thread.', '')

  await resize(1440)
  await visit('/examples/direct-messages')
  const composer = page.getByPlaceholder(/Message Alice/)
  await composer.fill('My draft')
  await page.getByRole('option', { name: /Alice Chen/ }).press('ArrowDown')
  check(await page.getByPlaceholder(/Message Bob/).inputValue() === '', 'Draft leaked')
  await page.getByRole('option', { name: /Bob Smith/ }).press('Home')
  check(await composer.inputValue() === 'My draft', 'Draft lost')
  await button('Send message').click()
  check(await composer.inputValue() === '', 'Draft not cleared')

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
