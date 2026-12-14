import { expect, test } from '@playwright/test'

for (const { name, width, height } of [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  test(`${name} layout, imagery and screenshots`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Meet Matilda.' })).toBeVisible()
    await expect(page.locator('main > section')).toHaveCount(5)
    await expect(page.locator('footer')).toBeVisible()
    const assets = await page.evaluate(async () => {
      await document.fonts.ready
      const images = Array.from(document.images)
      for (const image of images) image.loading = 'eager'
      return Promise.all(images.map(async (image) => {
        try {
          await image.decode()
          return ''
        } catch {
          return image.src
        }
      }))
    })
    expect(assets.filter(Boolean)).toEqual([])
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    const sliceLink = page.getByRole('link', { name: 'Enquire about a slice' })
    const sliceHref = new URL((await sliceLink.getAttribute('href'))!)
    expect(sliceHref.hostname).toBe('wa.me')
    expect(sliceHref.searchParams.get('text')).toContain('Matilda')
    const boxHref = new URL((await page.getByRole('link', { name: 'Enquire about a box' }).getAttribute('href'))!)
    expect(boxHref.searchParams.get('text')).toContain('variety box')
    await expect(page.getByText('Sample menu with concept imagery.', { exact: false })).toBeVisible()
    await expect(page.getByRole('link', { name: 'TikTok' })).toHaveAttribute('href', 'https://www.tiktok.com/@skycakes0')
    await page.screenshot({ path: `screenshots/${name}-hero.png` })
    await page.screenshot({ path: `screenshots/${name}-homepage.png`, fullPage: true })
    expect(errors).toEqual([])
  })
}

test('mobile navigation and custom cake enquiry', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible()
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Our Cakes' }).focus()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Our Cakes' }).click()
  await expect(page).toHaveURL(/#celebration$/)
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden()
  await page.getByRole('link', { name: 'Graduation' }).click()
  await expect(page).toHaveURL(/#design$/)
  const occasion = page.getByRole('combobox', { name: 'Occasion', exact: true })
  await expect(occasion).toHaveValue('Graduation')
  await page.getByRole('button', { name: 'Prepare your enquiry' }).click()
  await expect(page.getByRole('link', { name: 'Open your enquiry in WhatsApp' })).toHaveCount(0)
  await page.getByLabel('Your name').fill('Preview Test')
  await page.getByLabel('Event date').fill('2027-01-15')
  await page.getByLabel('Servings').fill('20')
  await page.getByLabel('Tell us about your cake').fill('Chocolate with gold details')
  await page.getByRole('button', { name: 'Prepare your enquiry' }).click()
  const handoff = page.getByRole('link', { name: 'Open your enquiry in WhatsApp' })
  const url = new URL((await handoff.getAttribute('href'))!)
  expect(url.hostname).toBe('wa.me')
  expect(url.pathname).toBe('/27620361496')
  expect(url.searchParams.get('text')).toMatch(/Occasion: Graduation\nDate: 15 January 2027\nServings: 20\nCake ideas: Chocolate with gold details/)
  await page.getByLabel('Servings').fill('24')
  await expect(handoff).toHaveCount(0)
})

test('pointer parallax respects reduced motion and width stays within viewport', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  const layer = page.locator('.hero-slice')
  await page.mouse.move(1300, 400)
  await expect.poll(() => layer.evaluate((element) => getComputedStyle(element).transform)).not.toBe('none')
  await page.getByRole('link', { name: 'Explore the variety box' }).click()
  await expect(page).toHaveURL(/#variety$/)
  await page.locator('.flavour-list').scrollIntoViewIfNeeded()
  await expect(page.getByText('Cookies & cream', { exact: true })).toBeInViewport()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(() => layer.evaluate((element) => getComputedStyle(element).transform)).toBe('none')
  for (const width of [320, 375, 640, 661, 768, 900, 1024, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
  expect(errors).toEqual([])
})
