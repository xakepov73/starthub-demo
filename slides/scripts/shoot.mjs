import fs from 'node:fs'
import { chromium } from 'playwright-chromium'

const baseUrl = process.env.SLIDEV_URL || 'http://localhost:3040'
const executablePath = [
  process.env.CHROME_PATH,
  `${process.env.HOME}/Library/Caches/ms-playwright/chromium_headless_shell-1169/chrome-mac/headless_shell`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  chromium.executablePath(),
].filter(Boolean).find(path => fs.existsSync(path))
const total = Number(process.env.SLIDES || 10)
const mode = process.env.MODE || 'shots'

fs.mkdirSync('exports', { recursive: true })

const browser = await chromium.launch({
  headless: true,
  executablePath,
  args: ['--no-sandbox', '--disable-gpu'],
})

const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
})

page.on('console', message => console.log(`[console:${message.type()}] ${message.text()}`))
page.on('pageerror', error => console.log(`[pageerror] ${error.message}`))

if (mode === 'diagnose') {
  await page.goto(baseUrl, { waitUntil: 'networkidle', timeout: 60000 }).catch(error => console.log(`[goto] ${error.message}`))
  await page.waitForTimeout(3000)
  console.log('[app-html]', (await page.locator('#app').innerHTML()).slice(0, 3000))
  await page.screenshot({ path: 'exports/diagnose.png' })
}
else if (mode === 'metrics') {
  for (let no = 1; no <= total; no++) {
    await page.goto(`${baseUrl}/${no}`, { waitUntil: 'networkidle', timeout: 60000 })
    await page.waitForTimeout(500)
    const data = await page.evaluate(() => {
      const rect = (selector) => {
        const el = document.querySelector(selector)
        if (!el)
          return null
        const r = el.getBoundingClientRect()
        return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }
      }
      return {
        slide: rect('.slidev-page-active'),
        title: rect('.slidev-page-active .ch-title'),
        body: rect('.slidev-page-active .ch-body'),
        grid: rect('.slidev-page-active .ch-problem__grid, .slidev-page-active .aud-grid, .slidev-page-active .sol-grid'),
        card: rect('.slidev-page-active .pain-card, .slidev-page-active .aud-card'),
        content: rect('.slidev-page-active .aud-card__value'),
        insight: rect('.slidev-page-active .ch-insight'),
        panel: rect('.slidev-page-active .value-panel'),
        list: rect('.slidev-page-active .sol-steps'),
        foot: rect('.slidev-page-active .value-panel__foot'),
      }
    })
    console.log(`--- slide ${no} ---`)
    console.log(JSON.stringify(data, null, 2))
  }
}
else {
  for (let no = 1; no <= total; no++) {
    await page.goto(`${baseUrl}/${no}`, { waitUntil: 'networkidle', timeout: 60000 })
    await page.waitForTimeout(1200)
    const file = `exports/slide-${String(no).padStart(2, '0')}.png`
    await page.screenshot({ path: file })
    console.log(`saved ${file}`)
  }
}

await browser.close()
