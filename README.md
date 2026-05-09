# CN Mobile Ecommerce Detail Demo

## 项目简介

CN Mobile Ecommerce Detail Demo 是一个 AI Coding / Agent Demo 项目，用于展示如何将中国移动电商商品详情页截图转化为可运行的前端页面。

项目基于 `reference/mobile-product.jpg` 的信息结构、布局层级、视觉密度和移动电商风格进行分析，由 Codex 生成 React + TypeScript + Tailwind CSS 页面，并使用 Playwright 进行自动验收与页面截图输出。

生成页面使用虚构品牌、虚构商品与 CSS 绘制的商品视觉，不复制真实平台资产。

## 技术栈

- Vite
- React
- TypeScript
- Tailwind CSS
- Playwright
- Codex

## 项目目录说明

```text
reference/mobile-product.jpg    参考截图，用于结构和风格分析
src/App.tsx                     生成页面代码，包含商品详情页结构与文案
src/index.css                   全局样式与 CSS 绘制商品视觉
tests/mobile-product.spec.ts    自动验收测试，检查核心文案并输出截图
runs/preview.png                自动截图结果
```

## 运行方式

```bash
npm install
npm run dev
npm run build
npm run test:e2e
```

本地开发时，`npm run dev` 会启动 Vite 开发服务。构建验收时，`npm run build` 会执行 TypeScript 编译和生产包构建。端到端验收时，`npm run test:e2e` 会运行 Playwright 测试并生成页面截图。

## 自动验收说明

Playwright 自动验收流程包含：

- 检查核心中文文案是否出现在页面中，例如商品名、价格、规格型号、优惠券与购买按钮。
- 检查底部购买栏中的 `加入购物车` 和 `立即购买` 按钮。
- 打开页面并自动生成截图，输出到 `runs/preview.png`，用于提交材料和视觉回归检查。

## 合规说明

- 参考截图仅用于结构、布局层级、视觉密度和移动电商风格分析。
- 生成页面使用虚构品牌 `SoundMax`、虚构商品 `SoundMax AirBuds S8 青春版` 和虚构店铺信息。
- 不复制真实平台 Logo、真实品牌商标、真实商品名或平台专有资产。
- 不包含任何私人用户信息或隐私数据。
- 商品图由 CSS 渐变、圆角和几何形状模拟生成，不依赖外部图片链接。

## 后续规划

- 截图理解：解析参考截图中的信息结构、视觉层级和核心模块。
- UI JSON 结构化分析：将页面模块、文案、层级和样式意图转换为结构化描述。
- 前端代码生成：由 Codex 生成 React + TypeScript + Tailwind CSS 页面。
- Playwright 自动截图：自动启动页面、执行验收并输出截图。
- 视觉差异对比：对比参考截图与生成页面的布局密度、模块位置和视觉风格。
- 自动修复闭环：根据测试结果和视觉差异，自动调整代码并再次验收。
