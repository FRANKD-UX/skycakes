import { expect, test } from '@playwright/test'

const categories = ['Birthday', 'Floral', 'Children’s', 'Graduation', 'Milestone']

test('all celebration categories preselect the enquiry occasion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const gallery = page.getByRole('region', { name: 'The art of celebration.' })
  const enquiry = page.getByRole('region', { name: 'Design your cake.' })

  for (const category of categories) {
    await test.step(category, async () => {
      await page.goto('/#celebration')
      await gallery.getByRole('link', { name: category, exact: true }).click()
      await expect(page).toHaveURL(/#design$/)
      await expect(enquiry.getByRole('combobox', { name: 'Occasion' })).toHaveValue(category)
    })
  }
})

test('keyboard users can move between and activate celebration links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#celebration')
  const gallery = page.getByRole('region', { name: 'The art of celebration.' })
  const floral = gallery.getByRole('link', { name: 'Floral', exact: true })
  await gallery.getByRole('link', { name: 'Birthday', exact: true }).focus()
  await page.keyboard.press('Tab')
  await expect(floral).toBeFocused()
  await expect(floral).toHaveCSS('outline-color', 'rgb(159, 32, 47)')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#design$/)
  await expect(page.getByRole('combobox', { name: 'Occasion' })).toHaveValue('Floral')
})
