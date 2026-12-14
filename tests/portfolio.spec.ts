import { expect, test } from '@playwright/test'

const facebook = 'https://web.facebook.com/profile.php?id=61558966795815'

test('portfolio expands and collapses, and every rendition resolves', async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto('/#portfolio')
  const portfolio = page.getByRole('region', { name: 'Made with love. Made for you.' })
  const photos = portfolio.getByRole('button', { name: /^View (?!all creations)/ })
  const expanded = portfolio.locator('#more-creations')
  const toggle = portfolio.getByRole('button', { name: 'View all creations' })
  const sectionOrder = await page.locator('main > section').evaluateAll((sections) => sections.slice(2, 5).map(({ id }) => id))
  expect(sectionOrder).toEqual(['celebration', 'portfolio', 'sweet-drop'])
  await expect(photos).toHaveCount(6)
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(expanded.locator('img')).toHaveCount(0)
  await toggle.click()
  await expect(photos).toHaveCount(14)
  await expect(expanded).toBeVisible()
  const collapse = portfolio.getByRole('button', { name: 'Show fewer creations' })
  await expect(collapse).toHaveAttribute('aria-expanded', 'true')

  const images = await portfolio.locator('.portfolio-grid img').evaluateAll(async (elements) => {
    const images = elements as HTMLImageElement[]
    await document.fonts.ready
    const bounds = (element: HTMLImageElement) => element.getBoundingClientRect().toJSON()
    const before = images.map(bounds)
    const loading = images.map((image) => image.loading)
    for (const image of images) image.loading = 'eager'
    await Promise.all(images.map((image) => image.decode()))
    return images.map((image, i) => ({
      url: image.currentSrc,
      variants: image.srcset.split(',').map((candidate) => candidate.trim().split(' ')[0]),
      sized: image.width > 0 && image.height > 0 && image.hasAttribute('width') && image.hasAttribute('height'),
      loading: loading[i],
      shifted: ['x', 'y', 'width', 'height'].some((key) => Math.abs(bounds(image)[key] - before[i][key]) > 1),
    }))
  })
  for (const image of images) {
    expect(image).toMatchObject({ sized: true, loading: 'lazy', shifted: false })
    expect(image.url).toMatch(/\/art\/portfolio\/[^/]+-440\.webp$/)
  }
  await Promise.all(images.flatMap(({ variants }) => variants).map(async (url) => {
    const response = await request.get(url)
    expect(response.ok(), url).toBe(true)
    expect(response.headers()['content-type'], url).toContain('image/webp')
  }))

  await collapse.click()
  await expect(photos).toHaveCount(6)
  await expect(toggle).toBeFocused()
  await expect(expanded).toBeHidden()
  expect(errors).toEqual([])
})

test('lightbox supports keyboard, touch-sized controls, focus restoration and scroll lock', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#portfolio')
  const first = page.getByRole('button', { name: 'View Chocolate layer cake with berries' })
  await first.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Cake photograph' })
  const close = dialog.getByRole('button', { name: 'Close photograph' })
  const previous = dialog.getByRole('button', { name: 'Previous photograph' })
  const next = dialog.getByRole('button', { name: 'Next photograph' })
  for (const control of [close, previous, next]) {
    const box = await control.boundingBox()
    expect(box?.width).toBeGreaterThanOrEqual(44)
    expect(box?.height).toBeGreaterThanOrEqual(44)
  }
  await expect(close).toBeFocused()
  await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden')
  const modalBox = await dialog.boundingBox()
  expect(Math.abs(modalBox!.x - (390 - modalBox!.x - modalBox!.width))).toBeLessThanOrEqual(1)
  const position = await page.evaluate(() => scrollY)
  await page.mouse.move(200, 400)
  await page.mouse.wheel(0, 500)
  await page.evaluate(() => new Promise(requestAnimationFrame))
  expect(await page.evaluate(() => scrollY)).toBe(position)

  const image = dialog.getByRole('img')
  await image.evaluate((img: HTMLImageElement) => img.decode())
  await expect(image).toHaveAttribute('src', /chocolate-berry-layer-cake\.webp$/)
  await page.keyboard.press('ArrowLeft')
  await expect(image).toHaveAttribute('src', /layered-dessert-cups\.webp$/)
  await next.click()
  await expect(image).toHaveAttribute('src', /chocolate-berry-layer-cake\.webp$/)
  await page.keyboard.press('ArrowRight')
  await expect(image).toHaveAttribute('src', /assorted-topped-cupcakes\.webp$/)
  await previous.click()
  await expect(image).toHaveAttribute('alt', /cut chocolate layer cake/)
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab')
    expect(await dialog.evaluate((element) => element.contains(document.activeElement) || document.activeElement === document.body)).toBe(true)
  }
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(first).toBeFocused()
  await expect(page.locator('html')).not.toHaveCSS('overflow-y', 'hidden')

  await page.getByRole('button', { name: 'View all creations' }).click()
  const last = page.getByRole('button', { name: 'View Lilac butterfly birthday cake' })
  await last.click()
  await expect(dialog.locator('figcaption')).toContainText('14 / 14')
  await next.click()
  await expect(dialog.locator('figcaption')).toContainText('1 / 14')
  await close.click()
  await expect(last).toBeFocused()
})

for (const { width, height, columns } of [
  { width: 1440, height: 1000, columns: 3 }, { width: 768, height: 1024, columns: 2 },
  { width: 390, height: 844, columns: 2 }, { width: 320, height: 844, columns: 1 },
]) {
  test(`portfolio and branded links fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const grid = page.locator('.portfolio-grid').first()
    expect(await grid.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length)).toBe(columns)
    await expect(grid.locator('li').first()).toHaveCSS('transform', 'none')
    await expect(page.locator('#celebration img[src*="/portfolio/"]')).toHaveCount(4)
    await expect(page.getByText('Floral image is concept artwork for inspiration.')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)

    const footer = page.getByRole('contentinfo')
    await expect(footer.getByRole('heading', { name: 'Connect with us' })).toBeVisible()
    const whatsapp = footer.getByRole('link', { name: 'WhatsApp +27 62 036 1496' })
    const facebookFooter = footer.getByRole('link', { name: 'Facebook', exact: true })
    const tiktok = footer.getByRole('link', { name: 'TikTok' })
    const facebookCta = page.getByRole('link', { name: 'See more creations on Facebook' })
    await expect(whatsapp).toHaveAttribute('href', /^https:\/\/wa\.me\/27620361496\?/)
    await expect(facebookFooter).toHaveAttribute('href', facebook)
    await expect(tiktok).toHaveAttribute('href', 'https://www.tiktok.com/@skycakes0')
    await expect(facebookCta).toHaveAttribute('href', facebook)
    for (const link of [facebookFooter, facebookCta, tiktok]) {
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
    for (const link of [whatsapp, facebookFooter, tiktok]) {
      expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44)
      const icon = await link.evaluate((element) => {
        const style = getComputedStyle(element, '::before')
        return [style.width, style.height, style.maskImage]
      })
      expect(icon).toEqual(['28px', '28px', expect.stringMatching(/^url\(/)])
    }
    const productLink = page.getByRole('link', { name: 'Enquire about a slice' })
    expect(await productLink.evaluate((element) => getComputedStyle(element, '::before').width)).toBe('16px')
  })
}
