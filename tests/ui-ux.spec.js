import { test, expect } from '@playwright/test'
import path from 'node:path'

const SCREENSHOT_DIR = path.resolve('test-results/screenshots')

test.describe('whoami — Studio Vertical Editorial UI/UX', () => {
  test('1. Default Studio Light Mode, Vertical Scroll, Overflow Clip, and Dark Mode Persistence', async ({
    page
  }) => {
    await page.goto('/')

    const html = page.locator('html')
    await expect(html).toHaveAttribute('data-mode', 'light')
    await expect(html).toHaveClass(/light/)

    const lightState = await page.evaluate(() => {
      const style = window.getComputedStyle(document.body)
      return {
        bg: style.backgroundColor,
        overflowX: style.overflowX,
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      }
    })

    expect(lightState.overflowX).toBe('clip')
    expect(lightState.scrollHeight).toBeGreaterThan(lightState.innerHeight)
    expect(lightState.scrollWidth).toBe(lightState.innerWidth)

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-light-full.png'),
      fullPage: true
    })

    // Toggle to Dark Mode and verify background changes and persists after reload
    await page.getByTestId('theme-toggle').click()
    await expect(html).toHaveAttribute('data-mode', 'dark')
    await expect(html).toHaveClass(/dark/)

    const darkBg = await page.evaluate(() => window.getComputedStyle(document.body).backgroundColor)
    expect(darkBg).not.toBe(lightState.bg)

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-dark-full.png'),
      fullPage: true
    })

    await page.reload()
    await expect(html).toHaveAttribute('data-mode', 'dark')
    await expect(html).toHaveClass(/dark/)

    // Switch back to Light Mode
    await page.getByTestId('theme-toggle').click()
    await expect(html).toHaveAttribute('data-mode', 'light')
    await expect(html).toHaveClass(/light/)
  })

  test('2. Section Navigation, Hash Sync, Keyboard Shortcuts, and Native Wheel Scroll', async ({
    page
  }) => {
    await page.goto('/')

    const backToTop = page.getByTestId('back-to-top')
    await expect(backToTop).toHaveCount(0)

    // Navbar link jumps to #projects and updates hash
    await page.getByTestId('nav-chapter-03').click()
    await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('#projects')
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(400)
    await expect(backToTop).toBeVisible()

    const headerState = await page.locator('header').evaluate((el) => ({
      position: window.getComputedStyle(el).position,
      top: Math.round(el.getBoundingClientRect().top)
    }))
    expect(headerState.position).toBe('sticky')
    expect(headerState.top).toBe(0)

    // Native mouse wheel scrolls freely without lock
    const beforeWheel = await page.evaluate(() => window.scrollY)
    await page.mouse.wheel(0, 300)
    await expect.poll(() => page.evaluate(() => window.scrollY)).not.toBe(beforeWheel)

    // Floating back-to-top button returns to top and hides itself
    await backToTop.click()
    await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('#overview')
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(80)
    await expect(backToTop).toHaveCount(0)

    // Keyboard shortcuts: G jumps to #contact, gg returns to top
    await page.keyboard.press('G')
    await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('#contact')

    await page.evaluate(() => {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'auto' })
    })
    await expect(page.locator('footer')).toBeInViewport()
    await expect(backToTop).toHaveCount(0)

    await page.keyboard.press('g')
    await page.keyboard.press('g')
    await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('#overview')
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(80)

    // Number shortcut 2 jumps to #experience
    await page.keyboard.press('2')
    await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('#experience')
  })

  test('3. Projects Filter, Active Proof Sheet Selection, and Verified External Links', async ({
    page
  }) => {
    await page.goto('/#projects')

    const activeTitle = page.getByTestId('active-project-title')
    await expect(activeTitle).toHaveText('E-Commerce Batch Platform')

    // Select another project row
    await page.getByTestId('project-row-1').click()
    await expect(activeTitle).toHaveText('Enterprise Contract & Document System')

    await page.getByTestId('project-row-4').click()
    await expect(activeTitle).toHaveText('whoami - Personal Portfolio')

    // Filter by category resets selection to first matching item
    await page.getByTestId('filter-Company Work').click()
    await expect(activeTitle).toHaveText('E-Commerce Batch Platform')
    await expect(page.locator('[data-testid^="project-row-"]')).toHaveCount(2)

    await page.getByTestId('filter-All').click()
    await expect(page.locator('[data-testid^="project-row-"]')).toHaveCount(6)

    // Verify key external links and rel safety attributes
    const requiredHrefs = [
      'https://github.com/haminh7036',
      'https://www.linkedin.com/in/haminh7036',
      'https://github.com/laravel/telescope/pull/1669',
      'https://github.com/laravel/telescope/pull/1671',
      'https://api.mingdev.io.vn/health',
      'https://github.com/haminh7036/whoami',
      'https://github.com/haminh7036/neovim-config'
    ]
    for (const href of requiredHrefs) {
      const link = page.locator(`a[href="${href}"]`).first()
      await expect(link).toBeAttached()
      await expect(link).toHaveAttribute('rel', /noopener/)
    }
  })

  test('4. Mobile Responsive Layout (390x844 & 375x812), Above-the-Fold Hero, and Unclipped Titles', async ({
    page
  }) => {
    for (const vp of [
      { width: 390, height: 844, name: 'mobile-390-light.png' },
      { width: 375, height: 812, name: 'mobile-375-light.png' }
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto('/')

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      }))
      expect(overflow.scrollWidth).toBe(overflow.innerWidth)

      // Hero heading and primary button fit inside initial viewport
      const h1Box = await page.locator('h1').boundingBox()
      const ctaBox = await page.getByTestId('hero-view-projects').boundingBox()
      expect(h1Box).not.toBeNull()
      expect(ctaBox).not.toBeNull()
      expect(h1Box.y + h1Box.height).toBeLessThanOrEqual(vp.height)
      expect(ctaBox.y + ctaBox.height).toBeLessThanOrEqual(vp.height)

      // Project titles do not use text-overflow: ellipsis truncation
      const firstRowOverflow = await page
        .getByTestId('project-row-0')
        .locator('span.font-display')
        .evaluate((el) => window.getComputedStyle(el).textOverflow)
      expect(firstRowOverflow).not.toBe('ellipsis')

      await page.screenshot({ path: path.join(SCREENSHOT_DIR, vp.name), fullPage: true })
    }
  })
})
