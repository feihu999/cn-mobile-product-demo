import { expect, test } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

test('mobile ecommerce product detail page renders and captures screenshot', async ({ page }) => {
  await page.goto('/')

  const body = page.locator('body')

  await expect(body).toContainText('SoundMax AirBuds S8 青春版')
  await expect(body).toContainText('¥129')
  await expect(body).toContainText('平台券')
  await expect(body).toContainText('规格型号')
  await expect(body).toContainText('加入购物车')
  await expect(body).toContainText('立即购买')

  const runsDir = path.join(process.cwd(), 'runs')
  fs.mkdirSync(runsDir, { recursive: true })

  await page.screenshot({
    path: path.join(runsDir, 'preview.png'),
    fullPage: true,
  })
})
