/**
 * Diagnostic: measure TradingView containers/wrappers/iframes at 320px
 * and screenshot each chart so the "left-shifted chart" issue can be
 * seen exactly as a mobile user sees it.
 *
 * Usage: node scripts/check-charts.mjs [url]
 * Default url: https://theai-trader.com/
 */
import { mkdirSync } from 'fs'
import { chromium } from 'playwright'

const url = process.argv[2] || 'https://theai-trader.com/'
mkdirSync('scripts/shots', { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 320, height: 800 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
})

console.log('opening', url)
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
await page.waitForTimeout(15000) // let TradingView widgets initialize

const data = await page.evaluate(() => {
  const out = []
  document.querySelectorAll('[id^="tv-chart-"], [id^="tv-mini-"], [id^="tvac-"], [id^="tv-"]').forEach((el) => {
    const w = el.getBoundingClientRect().width
    const wrapper = el.querySelector('div[id^="tradingview_"]')
    const iframe = el.querySelector('iframe')
    out.push({
      id: el.id,
      containerW: Math.round(w),
      wrapperW: wrapper ? Math.round(wrapper.getBoundingClientRect().width) : null,
      iframeW: iframe ? Math.round(iframe.getBoundingClientRect().width) : null,
    })
  })
  return {
    innerW: window.innerWidth,
    docScrollW: document.documentElement.scrollWidth,
    bodyScrollW: document.body.scrollWidth,
    charts: out,
  }
})

console.log(JSON.stringify(data, null, 2))

// Screenshot every chart found
const els = await page.$$('[id^="tv-chart-"], [id^="tv-mini-"], [id^="tvac-"], [id^="tv-"]')
for (let i = 0; i < els.length; i++) {
  try {
    await els[i].scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)
    const id = (await els[i].getAttribute('id')).replace(/[^a-zA-Z0-9_-]/g, '_')
    await els[i].screenshot({ path: `scripts/shots/chart-${i}-${id}.png` })
    console.log('saved scripts/shots/chart-' + i + '-' + id + '.png')
  } catch (e) {
    console.log('screenshot failed for #' + i, e.message)
  }
}

await page.screenshot({ path: 'scripts/shots/page-top.png' })
console.log('saved scripts/shots/page-top.png')

await browser.close()
console.log('done')
