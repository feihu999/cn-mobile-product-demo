const specs = [
  { name: '云感白', tone: 'white' },
  { name: '星夜黑', tone: 'black' },
  { name: '冰湖蓝', tone: 'blue' },
]

const serviceItems = ['7天无理由', '退货包运费', '正品保障', '一年质保']
const reviewTags = ['音质清透', '佩戴舒服', '降噪明显', '续航耐用']

function ProductSketch({ tone = 'blue', compact = false }: { tone?: string; compact?: boolean }) {
  return (
    <div className={`product-sketch ${tone} ${compact ? 'compact' : ''}`} aria-hidden="true">
      <div className="case-back" />
      <div className="case-body">
        <span className="case-light" />
      </div>
      <div className="bud bud-left">
        <span className="bud-cap" />
        <span className="bud-stem" />
      </div>
      <div className="bud bud-right">
        <span className="bud-cap" />
        <span className="bud-stem" />
      </div>
    </div>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-[#e9edf1] text-[#171717]">
      <div className="mx-auto min-h-screen w-[390px] bg-[#f5f5f5] pb-[92px] shadow-2xl shadow-slate-300/70">
        <section className="relative overflow-hidden rounded-b-[26px] bg-[linear-gradient(180deg,#f7fbff_0%,#e6f4f6_54%,#fdf0dc_100%)] px-4 pb-0 pt-4">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-[#d91d1d]" />
          <nav className="relative z-10 flex items-center justify-between">
            <button className="nav-icon" aria-label="返回">
              ‹
            </button>
            <div className="flex gap-2">
              <button className="nav-icon nav-dot" aria-label="更多操作">
                ◐
              </button>
              <button className="nav-icon" aria-label="分享">
                ⇧
              </button>
            </div>
          </nav>

          <div className="relative z-10 mt-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-slate-500">SoundMax Audio</p>
            <h1 className="mt-1 text-[34px] font-black leading-none tracking-tight text-slate-950">
              AirBuds S8
              <span className="ml-2 text-[26px]">青春版</span>
            </h1>
            <p className="mt-3 text-[15px] font-semibold text-slate-500">
              42dB 主动降噪 | 12.4mm 大动圈 | 蓝牙 5.4
            </p>
          </div>

          <div className="relative z-0 mt-5 h-[292px]">
            <div className="absolute left-[-34px] top-[86px] h-[124px] w-[154px] rounded-[42px] bg-[#24282a] shadow-[inset_0_10px_24px_rgba(255,255,255,0.1),0_20px_30px_rgba(15,23,42,0.25)]" />
            <div className="absolute right-[-28px] top-[74px] h-[132px] w-[158px] rounded-[44px] bg-white/90 shadow-[inset_0_8px_22px_rgba(255,255,255,0.9),0_18px_32px_rgba(148,163,184,0.35)]" />
            <ProductSketch />
            <div className="absolute bottom-0 left-[-18px] flex h-[92px] w-[180px] items-center rounded-tr-[34px] bg-[#df1717] pl-5 text-[48px] font-black text-[#fff7b8] shadow-lg">
              新品
            </div>
            <div className="absolute bottom-8 right-0 rounded-full bg-[#d91d1d] px-4 py-2 text-[18px] font-black text-white shadow-md">
              全国联保 | 官方正品
            </div>
            <div className="absolute bottom-1 right-2 text-[30px] font-black text-slate-950">潮流配色 · 动人音质</div>
          </div>
        </section>

        <section className="promo-band">
          <div>
            <div className="flex items-end gap-2">
              <span className="coupon-label">券后</span>
              <span className="text-[42px] font-black leading-none">¥129</span>
              <span className="mb-1 text-[18px] text-white/70 line-through">¥169</span>
            </div>
            <div className="mt-2 inline-flex rounded-md bg-[#fff0bf] px-2 py-1 text-[15px] font-black text-[#d71920]">
              08:00 抢券后再省
            </div>
          </div>
          <div className="promo-stamp">
            <span>限时补贴</span>
            <strong>买贵补差</strong>
          </div>
        </section>

        <section className="panel rounded-none border-b border-slate-100">
          <div className="flex items-center gap-3">
            <ProductSketch tone="white" compact />
            <div className="w-12 text-[20px] font-bold leading-tight text-slate-400" aria-label="规格型号">规格<br />型号</div>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {specs.map((spec, index) => (
                <button className={`sku-card ${index === 0 ? 'active' : ''}`} key={spec.name}>
                  <ProductSketch tone={spec.tone} compact />
                  <span>{spec.name}</span>
                  {index === 0 && <em>荐</em>}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="panel mt-2">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <span className="coupon-chip">10元平台券</span>
              <span className="coupon-chip outline">满299减20平台券</span>
            </div>
            <span className="text-3xl leading-none text-slate-300">›</span>
          </div>
          <div className="mt-3 rounded-lg bg-[#18bd11] px-3 py-2 text-[17px] font-black text-white">
            闪电达 | 次日达 | 1小时内下单最快明天达，超时未达享补偿
          </div>
        </section>

        <section className="panel mt-2">
          <div className="mb-3 flex flex-wrap gap-2">
            {serviceItems.map((item) => (
              <span className="service-pill" key={item}>
                {item}
              </span>
            ))}
          </div>
          <h2 className="text-[22px] font-black leading-snug">
            <span className="summary-badge">限时补贴</span>
            <span className="summary-brand">品牌</span>
            SoundMax AirBuds S8 青春版 真无线蓝牙降噪耳机
            <span className="ml-1 inline-block rounded bg-[#30b741] px-1.5 py-0.5 text-[15px] text-white">退货包运费</span>
          </h2>
          <p className="mt-2 text-[14px] font-semibold leading-relaxed text-slate-600">
            42dB 主动降噪，12.4mm 大动圈，低延迟游戏模式，30 小时长续航，通勤、网课、游戏都轻松。
          </p>
          <div className="mt-3 flex gap-2 overflow-hidden">
            {reviewTags.map((tag) => (
              <span className="review-tag" key={tag}>
                多人评价“{tag}”
              </span>
            ))}
          </div>
        </section>

        <section className="brand-card mx-3 mt-3">
          <div className="brand-mark">SM</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[20px] font-black text-white">SoundMax 数码旗舰店</p>
            <p className="mt-1 text-[13px] font-semibold text-white/75">该品牌累计热销 86万+ 件</p>
          </div>
          <span className="text-4xl text-white/55">›</span>
        </section>

        <section className="mx-3 mt-3 rounded-xl bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[17px] font-black">商品摘要</h2>
            <span className="text-[12px] font-semibold text-slate-400">参数与保障</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[13px] font-semibold text-slate-600">
            <div className="summary-cell">产品名称：SoundMax AirBuds S8 青春版</div>
            <div className="summary-cell">连接方式：蓝牙 5.4</div>
            <div className="summary-cell">降噪深度：42dB 主动降噪</div>
            <div className="summary-cell">续航时间：约 30 小时</div>
          </div>
        </section>
      </div>

      <footer className="bottom-bar">
        <button className="bar-tool">
          <span>⌂</span>
          品牌
        </button>
        <button className="bar-tool">
          <span>♡</span>
          收藏
        </button>
        <button className="bar-tool">
          <span>☏</span>
          客服
        </button>
        <button className="cart-button">加入购物车</button>
        <button className="buy-button">立即购买</button>
      </footer>
    </main>
  )
}

export default App
