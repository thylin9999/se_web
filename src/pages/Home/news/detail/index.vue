<script setup lang="ts">
const newsDetail = ref<any>()
const route = useRoute()
const acId = computed(() => String(route.query.id ?? ''))
const title = computed(() => (route.query.title as string) || '富融 回饋金活動')

const rebatePlans = [
  { plan: 'A', deposit: '500-1,000', reward: '58-88' },
  { plan: 'B', deposit: '10,000', reward: '888' },
  { plan: 'C', deposit: '30,000', reward: '2,888' },
  { plan: 'D', deposit: '50,000', reward: '3,888' },
  { plan: 'E', deposit: '100,000', reward: '8,888' },
  { plan: 'F', deposit: '200,000', reward: '18,888' },
  { plan: 'G', deposit: '300,000', reward: '28,888' },
  { plan: 'H', deposit: '500,000', reward: '38,888' },
  { plan: 'I', deposit: '1,000,000', reward: '88,888' },
  { plan: 'J', deposit: '2,000,000', reward: '188,888' },
  { plan: 'K', deposit: '5,000,000', reward: '388,888' },
  { plan: 'L', deposit: '10,000,000', reward: '888,888' },
]

const rebateRules = [
  '用戶如未申請活動優惠並且進行有效認購則視為放棄該項方案回饋禮金。',
  '用戶申請好運金後，需要達到相對應的認購額方可正常贖回。',
  '用戶預約晉級好運金，未完成之前不可以進行任何操作，回饋禮金一經派送，不可退還。',
  '用戶單次認購高、低，多、空或者高多、高空、低多、低空超過3個則視為違規認購。',
  '用戶只享受首次入金優惠，如若發現同一支付方式、同一姓名、同一電話號碼的用戶存在套利行為，我司保留取消或回收會員優惠禮金的權利。',
  '根據國家規定，如您中極值特碼100倍獎勵屬於偶然所得的收入，需根據國家稅收要求繳納20%的個人所得稅！此稅收由平臺代收、代繳！',
  '本次優惠活動最終解釋權和裁決權歸《富融》所有，富融保留修改、暫停、終止該優惠活動等所有權利，歡迎光臨富融！',
]

async function fetchGetNews() {
  const res = await getNewsDetail({
    info_id: route.query.id! as string,
  })
  if (res.code === 200) {
    newsDetail.value = {
      ...res.data,
      content: res.data.content?.replace(
        /<p>|<\/p>|&lt;p&gt;|&lt;\/p&gt;|\r\n|/g,
        '',
      ),
    }
  }
}

onMounted(() => {
  if (acId.value !== '12')
    fetchGetNews()
})
</script>

<template>
  <div class="w-full" :class="acId === '12' ? 'rebate-page' : 'bg-white'">
    <NavBar :title="title" />

    <div v-if="acId === '12'" class="rebate-wrap">
      <!-- 顶部鲜明主视觉：纯 CSS -->
      <header class="hero">
        <div class="hero-glow hero-glow-a"></div>
        <div class="hero-glow hero-glow-b"></div>
        <div class="s1 hero-spark"></div>
        <div class="hero-spark s2"></div>
        <div class="hero-spark s3"></div>
        <div class="c1 hero-coin">
          $
        </div>
        <div class="hero-coin c2">
          $
        </div>
        <div class="hero-coin c3">
          $
        </div>

        <p class="hero-brand">
          富融專屬福利
        </p>
        <div class="hero-title-wrap">
          <span class="hero-badge">限時開放</span>
          <h1 class="hero-title">
            回饋金
          </h1>
          <p class="hero-en">
            CASH REBATE
          </p>
        </div>
        <p class="hero-slogan">
          感恩會員 · 現金回饋
        </p>
        <div class="hero-wave"></div>
      </header>

      <!-- 介绍条 -->
      <section class="intro-strip">
        <p>
          富融為回饋新老用戶長期信任與支持，現推出「好運金」優惠。會員用戶達標首次入金，即可領取對應回饋禮金：
        </p>
      </section>

      <!-- 方案列表：紧凑横向行 -->
      <section class="plan-section">
        <div class="section-head">
          <span class="section-mark"></span>
          <h2>活動方案</h2>
          <span class="section-mark"></span>
        </div>

        <div class="plan-list">
          <div class="plan-thead">
            <span>方案</span>
            <span>首次入金</span>
            <span>回饋禮金</span>
          </div>
          <article
            v-for="item in rebatePlans"
            :key="item.plan"
            class="plan-item"
          >
            <span class="plan-code">{{ item.plan }}</span>
            <span class="plan-deposit">{{ item.deposit }}</span>
            <span class="plan-reward">{{ item.reward }}</span>
          </article>
        </div>
      </section>

      <!-- 规则：步骤编号大圆 -->
      <section class="rule-section">
        <div class="section-head light">
          <span class="section-mark"></span>
          <h2>活動規則</h2>
          <span class="section-mark"></span>
        </div>
        <div class="rule-board">
          <div v-for="(rule, index) in rebateRules" :key="index" class="rule-row">
            <div class="rule-no">
              {{ String(index + 1).padStart(2, '0') }}
            </div>
            <p>{{ rule }}</p>
          </div>
        </div>
      </section>

      <footer class="rebate-foot">
        最終解釋權歸富融所有
      </footer>
    </div>

    <div v-else class="w-full p-[20px]">
      <div class="news-content" v-html="newsDetail?.content"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.rebate-page {
  min-height: 100vh;
  background: #fff4e8;
}

.rebate-wrap {
  padding-bottom: 32px;
}

/* ===== Hero ===== */
.hero {
  position: relative;
  overflow: hidden;
  margin: 0 0 14px;
  padding: 24px 20px 36px;
  background:
    radial-gradient(circle at 20% 20%, rgba(255, 236, 179, 0.55), transparent 40%),
    radial-gradient(circle at 85% 25%, rgba(255, 183, 77, 0.45), transparent 42%),
    linear-gradient(155deg, #ff8a1f 0%, #f97316 42%, #ea580c 78%, #c2410c 100%);
  color: #fff;
  text-align: center;
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(2px);
  pointer-events: none;
}

.hero-glow-a {
  top: -40px;
  left: -30px;
  width: 140px;
  height: 140px;
  background: rgba(255, 255, 255, 0.18);
}

.hero-glow-b {
  right: -20px;
  bottom: 20px;
  width: 110px;
  height: 110px;
  background: rgba(255, 214, 102, 0.25);
}

.hero-spark {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffe9a8;
  box-shadow: 0 0 10px #ffd666;
  animation: twinkle 2.2s ease-in-out infinite;

  &.s1 { top: 22%; left: 14%; animation-delay: 0s; }
  &.s2 { top: 18%; right: 18%; width: 8px; height: 8px; animation-delay: 0.6s; }
  &.s3 { top: 46%; right: 10%; animation-delay: 1.1s; }
}

.hero-coin {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(145deg, #ffe08a, #f5b301 55%, #d97706);
  color: #9a3412;
  font-size: 16px;
  font-weight: 800;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.55);
  animation: floatY 3.4s ease-in-out infinite;

  &.c1 { top: 56px; left: 18px; }
  &.c2 { top: 78px; right: 22px; animation-delay: 0.8s; width: 28px; height: 28px; font-size: 13px; }
  &.c3 { bottom: 58px; left: 42px; animation-delay: 1.4s; width: 24px; height: 24px; font-size: 12px; }
}

.hero-brand {
  position: relative;
  z-index: 1;
  margin: 0 0 10px;
  font-size: 13px;
  letter-spacing: 3px;
  opacity: 0.92;
}

.hero-title-wrap {
  position: relative;
  z-index: 1;
  display: inline-block;
  padding: 8px 8px 4px;
}

.hero-badge {
  position: absolute;
  top: -6px;
  right: -18px;
  padding: 3px 8px;
  border-radius: 999px;
  background: #fff;
  color: #ea580c;
  font-size: 11px;
  font-weight: 800;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
  transform: rotate(8deg);
}

.hero-title {
  margin: 0;
  font-size: 56px;
  line-height: 1;
  font-weight: 900;
  letter-spacing: 8px;
  text-shadow:
    0 3px 0 rgba(146, 64, 14, 0.35),
    0 12px 28px rgba(0, 0, 0, 0.22);
  background: linear-gradient(180deg, #fff8e7 0%, #ffffff 45%, #ffe08a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.35);
}

.hero-en {
  margin: 6px 0 0;
  font-size: 12px;
  letter-spacing: 4px;
  opacity: 0.85;
  font-weight: 600;
}

.hero-slogan {
  position: relative;
  z-index: 1;
  margin: 12px 0 0;
  font-size: 14px;
  letter-spacing: 1px;
}

.hero-wave {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 28px;
  background:
    radial-gradient(circle at 10% 0, transparent 16px, #fff4e8 17px) 0 0 / 40px 28px repeat-x,
    radial-gradient(circle at 30px 0, transparent 16px, #fff4e8 17px) 20px 0 / 40px 28px repeat-x;
}

/* ===== Intro ===== */
.intro-strip {
  margin: 0 14px 14px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #fff;
  border-left: 4px solid #f97316;
  box-shadow: 0 8px 20px rgba(249, 115, 22, 0.08);

  p {
    margin: 0;
    color: #9a3412;
    font-size: 13px;
    line-height: 1.7;
    text-align: justify;
  }
}

/* ===== Section head ===== */
.section-head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 14px;

  h2 {
    margin: 0;
    color: #c2410c;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 2px;
  }

  &.light h2 {
    color: #fff7ed;
  }
}

.section-mark {
  width: 28px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #fb923c, transparent);
}

.section-head.light .section-mark {
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent);
}

/* ===== Plans ===== */
.plan-section {
  padding: 0 14px;
}

.plan-list {
  overflow: hidden;
  border: 1px solid #ffd7b0;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 6px 16px rgba(194, 65, 12, 0.08);
}

.plan-thead,
.plan-item {
  display: grid;
  grid-template-columns: 52px 1fr 1fr;
  align-items: center;
  gap: 4px;
  padding: 0 10px;
}

.plan-thead {
  height: 34px;
  background: linear-gradient(90deg, #fb923c, #ea580c);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
}

.plan-item {
  min-height: 36px;
  border-top: 1px solid #ffe4c7;
  text-align: center;
  font-size: 13px;

  &:nth-child(odd) {
    background: #fffaf5;
  }
}

.plan-code {
  color: #ea580c;
  font-weight: 800;
}

.plan-deposit {
  color: #7c2d12;
  font-weight: 600;
}

.plan-reward {
  color: #ea580c;
  font-weight: 800;
}

/* ===== Rules ===== */
.rule-section {
  margin: 18px 14px 0;
  padding: 16px 12px 12px;
  border-radius: 16px;
  background: linear-gradient(165deg, #fb923c 0%, #ea580c 55%, #c2410c 100%);
  box-shadow: 0 12px 28px rgba(194, 65, 12, 0.22);
}

.rule-board {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rule-row {
  display: flex;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(4px);

  p {
    margin: 0;
    color: #fff7ed;
    font-size: 12.5px;
    line-height: 1.65;
    text-align: justify;
  }
}

.rule-no {
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #fff;
  color: #ea580c;
  font-size: 12px;
  font-weight: 900;
  line-height: 30px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
}

.rebate-foot {
  margin-top: 18px;
  text-align: center;
  color: #c2410c;
  font-size: 12px;
  opacity: 0.75;
}

.news-content {
  line-height: 20px;
}

:deep() {
  .news-content {
    div,
    p,
    font {
      line-height: 20px;
    }

    font {
      display: block;
      margin: 15px 0;
    }

    img {
      width: 100%;
    }
  }
}

@keyframes floatY {
  0%,
  100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes twinkle {
  0%,
  100% { opacity: 0.35; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.15); }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
