import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const OUT = '/opt/cursor/artifacts'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const results = []

function log(step, ok, detail = '') {
  results.push({ step, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'} ${step}${detail ? ' — ' + detail : ''}`)
}

try {
  await page.goto('http://127.0.0.1:4521/', { waitUntil: 'networkidle' })
  await page.waitForSelector('.brand-title')
  const title = await page.locator('.brand-title').textContent()
  log('welcome branding', Boolean(title?.includes('KODERSI')), title)
  await page.screenshot({ path: `${OUT}/kodersi-welcome.png`, fullPage: true })

  await page.getByRole('button', { name: 'EN' }).click()
  await page.waitForTimeout(300)
  const enChoose = await page.locator('.profile-pick h2').textContent()
  log(
    'language EN',
    Boolean(enChoose?.toLowerCase().includes('choose') || enChoose?.includes('hero')),
    enChoose,
  )
  await page.getByRole('button', { name: 'PL' }).click()
  await page.waitForTimeout(300)

  await page.locator('.profile-select').first().click()
  await page.waitForSelector('.world-node')
  const worlds = await page.locator('.world-node').count()
  const locked = await page.locator('.world-node.is-locked').count()
  log('adventure map', worlds === 5 && locked === 4, `worlds=${worlds} locked=${locked}`)
  await page.screenshot({ path: `${OUT}/kodersi-map.png`, fullPage: true })

  await page.locator('.world-node.is-open').click()
  await page.waitForSelector('.mission-card')
  const missions = await page.locator('.mission-card').count()
  log('robotopia missions', missions === 15, `count=${missions}`)
  await page.screenshot({ path: `${OUT}/kodersi-missions.png`, fullPage: true })

  await page.locator('.mission-card').first().click()
  await page.waitForSelector('.blockly-host .blocklySvg')
  await page.waitForFunction(() => Boolean(window.__kodersiBlockly), null, { timeout: 5000 })
  const hasStart = await page.getByRole('button', { name: 'Start' }).count()
  log('mission editor', hasStart > 0, 'Start button + Blockly')
  await page.screenshot({ path: `${OUT}/kodersi-mission.png`, fullPage: true })

  await page.evaluate(() => {
    const ws = window.__kodersiBlockly
    ws.clear()
    const block = ws.newBlock('kodersi_move_forward')
    block.initSvg()
    block.render()
    block.moveBy(40, 40)
  })

  await page.getByRole('button', { name: 'Start' }).click()
  await page.waitForSelector('.success-modal', { timeout: 8000 })
  log('mission complete', true, 'success modal after Move Forward')
  await page.screenshot({ path: `${OUT}/kodersi-success.png`, fullPage: true })

  await page.getByRole('button', { name: /Wróć do świata|Back to world/i }).click()
  await page.waitForTimeout(400)
  await page.getByRole('button', { name: /Wróć|Back/i }).first().click()
  await page.waitForTimeout(300)
  await page.getByRole('button', { name: /Wróć|Back/i }).first().click()
  await page.waitForSelector('.brand-title', { timeout: 5000 })

  await page.locator('.parent-link').click()
  await page.waitForSelector('.parent-gate input')
  await page.locator('.parent-gate input').fill('1234')
  await page.getByRole('button', { name: /Odblokuj|Unlock/i }).click()
  await page.waitForSelector('.parent-profile-card')
  const progressText = await page.locator('.parent-profile-card').first().textContent()
  log(
    'parent panel',
    Boolean(progressText?.includes('1/') || progressText?.includes('Ukończone') || progressText?.includes('Completed')),
    'PIN unlock + progress',
  )
  await page.screenshot({ path: `${OUT}/kodersi-parent.png`, fullPage: true })
} catch (err) {
  console.error(err)
  await page.screenshot({ path: `${OUT}/kodersi-error.png`, fullPage: true }).catch(() => {})
  log('unexpected error', false, String(err))
} finally {
  await browser.close()
  const failed = results.filter((r) => !r.ok)
  console.log(JSON.stringify({ results, failed: failed.length }, null, 2))
  process.exit(failed.length ? 1 : 0)
}
