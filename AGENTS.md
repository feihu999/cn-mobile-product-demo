# Project Instructions

This project is a demo for converting a Chinese mobile ecommerce product detail screenshot into a runnable frontend page.

## Goal

Build a realistic Chinese mobile ecommerce product detail page inspired by the reference screenshot:

- `reference/mobile-product.jpg`

The page should use the screenshot as a structure and style reference, but must not copy real brand names, logos, trademarks, or platform-specific assets.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Playwright

## UI Requirements

Use a 390px wide mobile layout centered on desktop.

The page should include:

1. Top navigation
   - Back button
   - Share button
   - Small action icon

2. Product hero area
   - Large product image placeholder
   - Product title and selling points
   - Visual style inspired by Chinese mobile ecommerce pages

3. Price and promotion area
   - Coupon price
   - Original price
   - Limited-time promotion tag
   - Platform subsidy style block, but use fictional text

4. SKU selector
   - Color / specification selector
   - Several thumbnail cards

5. Coupon area
   - Platform coupon
   - Discount coupon
   - Right arrow

6. Delivery and service area
   - Fast delivery
   - Return shipping
   - Warranty
   - Authentic guarantee

7. Product summary
   - Product name
   - Key selling points
   - Review tags

8. Brand card
   - Fictional brand
   - Sales number
   - Right arrow

9. Bottom fixed action bar
   - Brand
   - Favorite
   - Customer service
   - Add to cart
   - Buy now

## Fictional Product Information

Use fictional information:

- Brand: SoundMax
- Product: SoundMax AirBuds S8 青春版
- Price: ¥129
- Original price: ¥169
- Selling points:
  - 42dB 主动降噪
  - 12.4mm 大动圈
  - 低延迟游戏模式
  - 30 小时长续航
  - 蓝牙 5.4
- Store: SoundMax 数码旗舰店

## Compliance Requirements

- Do not use real JD, Xiaomi, Redmi, Taobao, Pinduoduo, or Tmall names.
- Do not copy any real logo.
- Do not include private user information.
- Use fictional product images or CSS-drawn placeholders.
- The result should look like a Chinese ecommerce page, not a direct clone of any real platform.

## Done When

- `npm run build` passes.
- `npm run dev` opens the page.
- `npm run test:e2e` passes.
- Playwright saves a screenshot to `runs/preview.png`.
- The page contains these Chinese texts:
  - SoundMax AirBuds S8 青春版
  - ¥129
  - 平台券
  - 规格型号
  - 加入购物车
  - 立即购买