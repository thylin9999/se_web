<script setup lang="ts">
import heroImg from '~/assets/images/banner/active1.jpg'

const newsDetail = ref<any>()
const route = useRoute()
const acId = computed(() => String(route.query.id ?? ''))
const title = computed(() => (route.query.title as string) || '富融 回饋金活動')

const rebatePlans = [
  { plan: 'A', deposit: '500-1000', reward: '58-88' },
  { plan: 'B', deposit: '5,000', reward: '388' },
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

    <div v-if="acId === '12'" class="rebate-body">
      <section class="rebate-hero">
        <img :src="heroImg" alt="回饋金活動" class="hero-img" />
      </section>

      <section class="rebate-card">
        <div class="card-ribbon">
          活動詳情
        </div>
        <p class="card-intro">
          富融為了回饋新老用戶長期以來的信任與支持，現推出優惠活動。只要您是富融的會員用戶，即可領取富融的「好運金」，以及各項回饋禮金如下：
        </p>
        <div class="table-wrap">
          <table class="rebate-table">
            <thead>
              <tr>
                <th>方案</th>
                <th>首次入金</th>
                <th>回饋禮金</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in rebatePlans" :key="item.plan">
                <td>{{ item.plan }}</td>
                <td>{{ item.deposit }}</td>
                <td class="reward">
                  {{ item.reward }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="rebate-card">
        <div class="card-ribbon">
          活動規則
        </div>
        <ol class="rule-list">
          <li v-for="(rule, index) in rebateRules" :key="index">
            <span class="rule-index">{{ index + 1 }}.</span>
            <span class="rule-text">{{ rule }}</span>
          </li>
        </ol>
      </section>
    </div>

    <div v-else class="w-full p-[20px]">
      <div class="news-content" v-html="newsDetail?.content"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.rebate-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fff3e6 0%, #ffe8d1 40%, #fff7ef 100%);
  padding-bottom: 28px;
}

.rebate-body {
  padding: 12px 14px 0;
}

.rebate-hero {
  overflow: hidden;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(234, 88, 12, 0.18);
}

.hero-img {
  display: block;
  width: 100%;
  height: auto;
}

.rebate-card {
  position: relative;
  margin-top: 22px;
  padding: 28px 14px 16px;
  border-radius: 14px;
  background: #fffdf9;
  border: 1px solid #ffd7b0;
  box-shadow: 0 6px 18px rgba(234, 88, 12, 0.1);
}

.card-ribbon {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  min-width: 112px;
  height: 28px;
  padding: 0 18px;
  border-radius: 6px;
  background: linear-gradient(90deg, #fb923c, #f97316);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  line-height: 28px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(249, 115, 22, 0.35);

  &::before,
  &::after {
    content: '';
    position: absolute;
    bottom: -6px;
    width: 0;
    height: 0;
    border-style: solid;
  }

  &::before {
    left: -1px;
    border-width: 6px 8px 0 0;
    border-color: #c2410c transparent transparent transparent;
  }

  &::after {
    right: -1px;
    border-width: 6px 0 0 8px;
    border-color: #c2410c transparent transparent transparent;
  }
}

.card-intro {
  margin: 0 0 14px;
  color: #7c2d12;
  font-size: 13px;
  line-height: 1.7;
  text-align: justify;
}

.table-wrap {
  overflow: hidden;
  border: 1px solid #ffd7b0;
  border-radius: 10px;
}

.rebate-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;

  th,
  td {
    padding: 10px 6px;
    text-align: center;
    font-size: 13px;
    line-height: 1.3;
  }

  th {
    background: linear-gradient(90deg, #fb923c, #ea580c);
    color: #fff;
    font-weight: 700;
  }

  tbody tr:nth-child(odd) {
    background: #fff7ed;
  }

  tbody tr:nth-child(even) {
    background: #fffdf9;
  }

  td {
    color: #9a3412;
    border-top: 1px solid #ffe4c7;
  }

  .reward {
    color: #ea580c;
    font-weight: 700;
  }
}

.rule-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.rule-list li {
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
  color: #9a3412;
  font-size: 13px;
  line-height: 1.7;
  text-align: justify;

  &:last-child {
    margin-bottom: 0;
  }
}

.rule-index {
  flex-shrink: 0;
  color: #ea580c;
  font-weight: 700;
}

.rule-text {
  flex: 1;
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
</style>

<route lang="yaml">
meta:
  layout: user
</route>
