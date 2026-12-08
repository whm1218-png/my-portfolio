import { chromium } from 'playwright'
import { mkdir, copyFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const url = process.argv[2] || 'http://127.0.0.1:4173/'
const root = path.resolve(import.meta.dirname, '..')
const outDir = path.join(root, 'deliverables')
const submitDir =
  process.env.PORTFOLIO_SUBMIT_DIR ||
  path.join(process.env.USERPROFILE || '', 'OneDrive', 'Desktop', '포트폴리오_제출')

await mkdir(outDir, { recursive: true })
await mkdir(submitDir, { recursive: true })

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
})
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
})

await page.goto(url, { waitUntil: 'networkidle', timeout: 120_000 })
await page.waitForTimeout(1200)

const mainShot = path.join(outDir, 'main-screen.png')
const fullShot = path.join(outDir, 'full-page-preview.png')
const pdfPath = path.join(outDir, 'portfolio.pdf')

await page.screenshot({ path: mainShot, fullPage: false })
await page.screenshot({ path: fullShot, fullPage: true })
await page.pdf({
  path: pdfPath,
  format: 'A4',
  printBackground: true,
  margin: { top: '12mm', right: '10mm', bottom: '12mm', left: '10mm' },
})

await browser.close()

const submitMain = path.join(submitDir, '메인화면_캡처.png')
const submitPdf = path.join(submitDir, '포트폴리오.pdf')
const submitLink = path.join(submitDir, '웹사이트_링크.txt')

await copyFile(mainShot, submitMain)
await copyFile(pdfPath, submitPdf)
await writeFile(submitLink, 'https://whm1218-png.github.io/my-portfolio/\n', 'utf8')

console.log(JSON.stringify({ url, mainShot, fullShot, pdfPath, submitMain, submitPdf, submitLink }, null, 2))
