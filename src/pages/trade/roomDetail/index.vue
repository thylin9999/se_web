<script setup lang="ts">
import { useRoute } from 'vue-router'
import { showFailToast, showSuccessToast } from 'vant'
import lineChart from '../../market/lineChart.vue'
import TotalBalance from '../TotalBalance2.vue'
import Issues from './Issues.vue'
import { getStorage } from '~/utils/storage'

const route = useRoute()
const title = computed(() => route.query.label)
const id = computed(() => route.query.id)
const ways = ref([])
async function getWays() {
  const { code, data } = await getPlayWays({ room_id: id.value })
  if (code === 200) {
    ways.value = data.data.reduce((all, item) => {
      const play_ways = item.play_ways.reduce((ways, way) => {
        ways.push({
          ...way,
          value: null,
        })
        return ways
      }, [])
      all.push({
        ...item,
        play_ways,
      })
      return all
    }, [])
    changeTab({
      id: 1,
      tab: '申購',
    })
  }
}
// room信息
interface IRoomInfo {
  id: number
  min_bet: number
  max_bet: number
  title: string
}
const roomInfo = getStorage('room') as IRoomInfo
// tabs
const activeTab = ref(1)

const dynaicWays = computed(() => ways.value[0])
const edgeWays = computed(() => ways.value[1])
const showList = ref<any[]>([])
const tabs = [
  {
    id: 1,
    tab: '申購',
  },
  {
    id: 2,
    tab: '和值',
  },
]
function changeTab(tab) {
  activeTab.value = tab.id
  showList.value = activeTab.value === 1 ? dynaicWays.value.play_ways : edgeWays.value.play_ways
}

function reset() {
  showList.value.forEach(x => x.value = null)
}

/** 去掉逗号、括号等非数字字符，避免 "1000(" 导致校验失败 */
function normalizeAmount(value: unknown) {
  if (value === null || value === undefined || value === '')
    return 0
  const num = Number(String(value).replace(/\D/g, ''))
  return Number.isFinite(num) ? num : 0
}

function isValidBetAmount(amount: number) {
  return amount >= roomInfo.min_bet && amount <= roomInfo.max_bet
}

const isConfirmActive = computed(() => {
  return showList.value.some((item) => {
    const amount = normalizeAmount(item.value)
    return isValidBetAmount(amount)
  })
})

// 確認彈框
const show = ref(false)
const buyList = ref<any[]>([])
const total = ref(0)
function toBuy() {
  const filled = showList.value
    .map(item => ({ item, amount: normalizeAmount(item.value) }))
    .filter(({ amount }) => amount > 0)

  if (!filled.length) {
    showFailToast('請輸入金額')
    return
  }

  const valid = filled.filter(({ amount }) => isValidBetAmount(amount))
  if (!valid.length) {
    showFailToast(
      `單筆認購範圍：¥${formatAmount(roomInfo.min_bet, 2)} - ¥${formatAmount(roomInfo.max_bet, 2)}`,
    )
    return
  }

  buyList.value = valid.map(({ item, amount }) => {
    item.value = amount
    return item
  })
  total.value = buyList.value.reduce((sum: number, item: any) => sum + Number(item.value), 0)
  show.value = true
}

// 取消
function cancel() {
  show.value = false
}
const apiParams = computed(() => {
  return {
    room_id: id.value,
    pagesize: 10,
    page: 1,
  }
})
async function submit() {
  const { code, data: issueData } = await getIssues(apiParams.value)
  if (code === 200) {
    const firtRow = issueData.data[0]
    const bet = buyList.value.reduce((all: any, item: any) => {
      all[item.name] = item.value
      return all
    }, {})
    const { code, msg } = await submitBet({
      bet: JSON.stringify(bet),
      issue_id: firtRow.id,
    })
    if (code === 200) {
      cancel()
      showList.value.forEach(x => x.value = null)
      showSuccessToast(msg)
    }
    else {
      cancel()
      showFailToast(msg)
    }
  }
}
// 封單中
const isClosing = ref(false)
function changeStatus(value: boolean) {
  if (!isClosing.value && value)
    showFailToast('封單中')

  isClosing.value = value
}

// 过滤输入框：仅保留数字
function formatter(value: string) {
  const digits = value.replace(/\D/g, '')
  if (!digits)
    return ''
  const num = Number(digits)
  return num > 0 ? String(num) : ''
}
onBeforeMount(() => {
  getWays()
})
</script>

<template>
  <div class="trade-detail-page">
    <div class="trade-detail-header">
      <TotalBalance
        :title="title"
        :if-flag="true"
        light-nav
        :noimg="false"
        balance-label="可用保證金"
        sub-label="今日獲利"
        mode-label="期貨交易"
      />
    </div>

    <div class="trade-detail-body">
      <div class="m-auto w-[92%]">
        <Issues :id="id" @change-status="changeStatus" />
      </div>

      <div
        class="trade-panel"
        :class="{ 'not-allowed': isClosing }"
      >
        <ul class="trade-tabs flex flex-center">
          <li
            v-for="tab in tabs"
            :key="tab.id"
            class="trade-tab flex-1 text-center"
            :class="{ 'trade-tab--active': tab.id === activeTab }"
            @click="changeTab(tab)"
          >
            {{ tab.tab }}
          </li>
        </ul>

        <ul v-if="showList" class="trade-grid">
          <li
            v-for="(item, index) in showList"
            :key="item.id"
            class="trade-grid__item"
            :class="{ 'trade-grid__item--left': index % 2 === 0 }"
          >
            <div class="trade-grid__row">
              <div class="trade-grid__label">
                <span>{{ item.name }}</span>
                <span>1:{{ item.rate }}</span>
              </div>
              <div
                class="trade-grid__input"
                :class="{
                  'trade-grid__input--active': isValidBetAmount(normalizeAmount(item.value)),
                }"
              >
                <van-field
                  v-model="item.value"
                  :formatter="formatter"
                  format-trigger="onChange"
                  class="transparent"
                  type="digit"
                  inputmode="numeric"
                />
              </div>
            </div>
          </li>
        </ul>

        <div class="trade-actions">
          <span class="trade-actions__btn" @click="reset">撤銷</span>
          <span
            class="trade-actions__btn"
            :class="{ 'trade-actions__btn--primary': isConfirmActive }"
            @click="toBuy"
          >認購</span>
        </div>
      </div>
    </div>

    <div class="trade-chart-block">
      <div class="trade-chart-head">
        <p>Markets</p>
        <h3>市場走勢</h3>
      </div>
      <lineChart />
    </div>
    <van-dialog
      v-model:show="show" :width="320" :show-cancel-button="false" :show-confirm-button="false"
      title="訂購明細(請確認認購單)"
    >
      <div class="w-full table pl-[15px] pr-[15px] text-center text-[14px] lh-[40px]">
        <div class="row header flex flex-center">
          <span class="flex-1">選項</span>
          <span class="flex-1">槓桿倍率</span>
          <span class="flex-1">金額</span>
        </div>
        <div class="body w-full">
          <div v-for="item in buyList" :key="item.id" class="row flex flex-center">
            <span class="flex-1">{{ item.name }}</span>
            <span class="flex-1 text-[#003087]">1:{{ item.rate }}</span>
            <span class="flex-1">{{ (item.value * 1).toFixed(2) }}</span>
          </div>
          <div class="text-right text-[12px]">
            <span>總金額：</span>
            <span class="font-bold text-[#003087]">{{ total.toFixed(2) }}</span>
          </div>
        </div>
        <div class="btns mb-[15px] mt-[15px] w-full flex flex-center lh-[40px]">
          <span class="flex-1" @click="cancel">取消</span>
          <span class="ml-[10px] flex-1 bg-primary text-white" @click="submit">確定</span>
        </div>
      </div>
    </van-dialog>
  </div>
</template>

<style lang="scss" scoped>
.trade-detail-page {
  min-height: 100%;
  background: #F6F4EE;
}

.trade-detail-header {
  padding: 0 0 18px;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
}

.trade-detail-body {
  padding-top: 12px;
}

.trade-panel {
  margin: 16px 16px 0;
  padding: 16px 14px 18px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(0, 48, 135, 0.06);
}

.trade-tabs {
  margin-bottom: 12px;
  padding: 4px;
  border-radius: 10px;
  background: #EEF3FB;
}

.trade-tab {
  height: 40px;
  line-height: 40px;
  font-size: 15px;
  color: #888;
  border-radius: 8px;
  transition: all 0.2s ease;

  &--active {
    background: #003087;
    color: #fff;
    font-weight: 600;
    box-shadow: 0 2px 8px rgba(0, 48, 135, 0.2);
  }
}

.trade-grid {
  display: flex;
  flex-wrap: wrap;
  padding: 0 4px 8px;

  &__item {
    width: calc(50% - 5px);
    margin-top: 10px;

    &--left {
      margin-right: 10px;
    }
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__label {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    width: 80px;
    height: 40px;
    padding: 0 6px;
    border-radius: 8px;
    background: #003087;
    color: #fff;
    font-size: 13px;
    font-weight: 500;
    line-height: 40px;
  }

  &__input {
    flex: 1;
    min-width: 0;
    background: #F6F8FC;
    border: 1px solid rgba(0, 48, 135, 0.08);

    &--active {
      background: #FFF8E1;
      border-color: #FFC20E;
    }
  }
}

.trade-actions {
  display: flex;
  gap: 12px;
  margin-top: 18px;

  &__btn {
    flex: 1;
    height: 42px;
    border: 1px solid #DDD;
    border-radius: 21px;
    background: #fff;
    color: #666;
    font-size: 15px;
    line-height: 42px;
    text-align: center;

    &--primary {
      border: none;
      background: #FFC20E;
      color: #003087;
      font-weight: 700;
      box-shadow: 0 4px 12px rgba(255, 194, 14, 0.35);
    }

    &:not(&--primary) {
      border-color: rgba(0, 48, 135, 0.18);
      background: #EEF3FB;
      color: #8A94A6;
    }
  }
}

.trade-chart-block {
  margin: 16px 16px 8px;
  padding-bottom: 12px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 48, 135, 0.05);
}

.trade-chart-head {
  padding: 14px 16px 0;

  p {
    margin: 0;
    color: #E0A800;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.2px;
    text-transform: uppercase;
  }

  h3 {
    margin: 4px 0 8px;
    color: #003087;
    font-size: 16px;
    font-weight: 700;
  }
}

.header {
  border-bottom: 1px solid #eee;
}

.not-allowed {
  pointer-events: none;
  cursor: not-allowed;
  opacity: 0.6;
}

.body {
  .row {
    border-bottom: 1px solid #eee;
  }
}

.btns {
  span {
    &.active,
    &.bg-primary {
      background: #003087 !important;
    }
  }
}
</style>
