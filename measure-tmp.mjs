import { chromium } from '@playwright/test'
const browser = await chromium.launch()
const page = await browser.newPage()
const run = async (url, w) => {
  await page.setViewportSize({ width: w, height: 900 })
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.waitForTimeout(900)
  return page.evaluate(() => {
    const f = document.querySelector('footer')
    const fr = f.getBoundingClientRect()
    const top = fr.top + scrollY
    const pick = (el) => { if (!el) return null; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return { tag: el.tagName, txt: (el.textContent||'').trim().slice(0,20), x: Math.round(r.left), dy: Math.round(r.top+scrollY-top), w: Math.round(r.width), h: Math.round(r.height), fs: cs.fontSize, fw: cs.fontWeight, lh: cs.lineHeight, disp: cs.display, gap: cs.gap } }
    const links = [...f.querySelectorAll('a')]
    const mails = links.filter(a => a.getAttribute('href')?.startsWith('mailto'))
    const impressum = links.filter(a => /Impressum/.test(a.textContent))
    const werbe = links.filter(a => /^Werbeagentur$/.test(a.textContent.trim()))
    const social = links.filter(a => /LinkedIn/.test(a.textContent))
    const nav = werbe[0]?.closest('nav')
    const legalRow = impressum[0]?.parentElement
    const footerLegal = impressum[0]
    return {
      footerH: Math.round(fr.height),
      mails: mails.map(a => ({ ...pick(a), parent: pick(a.parentElement), grand: pick(a.parentElement?.parentElement) })),
      werbe: werbe.map(a => ({ ...pick(a), parent: pick(a.parentElement), nav: pick(a.closest('nav')) })),
      nav,
      social: social.map(a => pick(a)),
      footerLegal: pick(footerLegal),
      legalRow: pick(legalRow),
    }
  })
}
const out = {}
for (const w of [375, 1000, 1100, 1500]) {
  out[w] = { live: await run('https://achtender.com/', w), local: await run('http://localhost:3000/', w) }
}
console.log(JSON.stringify(out, null, 2))
await browser.close()
