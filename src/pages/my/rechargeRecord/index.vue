<script setup lang="ts">
import dayjs from 'dayjs'

const state = reactive({
  depositValue: 1,
  statusValue: 0,
  recordList: [] as any[],
  order_id: undefined,
  start_date: undefined as any,
  picker_date: undefined,
  status: undefined as any,
  showPicker: false,
  choose_date: `${dayjs().format('YYYY-MM-DD')} - ${dayjs().format('YYYY-MM-DD')}`,
  loading: false,
  finished: false,
  page: 1,
  limit: 10,
})
const router = useRouter()
const depositTypeList = [
  { label: '訂單狀態', value: 1 },
  { label: '訂單日期', value: 2 },
  { label: '訂單號', value: 3 },
]

const statusList = [
  { label: '全部', value: 0 },
  { label: '入金成功', value: 1 },
  { label: '入金失敗', value: 2 },
  { label: '等待付款', value: 3 },
]

function toPage(path: string) {
  router.push(path)
}
function initState() {
  state.page = 1
  state.recordList = []
  state.loading = false
  state.finished = false
  state.status = undefined
  state.start_date = undefined
}

function changeDepositType(type: number) {
  if (type !== state.depositValue) {
    initState()
    state.order_id = undefined
    state.depositValue = type
    if (type === 2)
      state.start_date = dayjs().format('YYYY-MM-DD')
  }
}
function changeStatusType(type: number) {
  if (type !== state.statusValue) {
    initState()
    state.statusValue = type
    state.status = type === 0 ? undefined : type
  }
}
async function fetchGetUserRechargeRecord() {
  state.loading = true
  const res = await getUserRechargeRecord({
    status: state.status,
    order_id: state.order_id,
    start_date: state.start_date,
    limit: state.limit,
    page: state.page,
  })
  if (res.code === 200) {
    state.loading = false
    state.recordList = [...state.recordList, ...res.data.data]
    if (res.data.data?.length === 0)
      state.finished = true
  }
}

function handleDateConfirm(value: any) {
  initState()
  state.choose_date = `${value.selectedValues.join('-')} - ${dayjs().format('YYYY-MM-DD')}`
  state.start_date = value.selectedValues.join('-')
  state.showPicker = false
}
function handleLoadPage() {
  state.page = state.page + 1
  fetchGetUserRechargeRecord()
}
function handleSearch() {
  initState()
  fetchGetUserRechargeRecord()
}

onMounted(() => {
  fetchGetUserRechargeRecord()
})
watch(() => [state.start_date, state.statusValue, state.depositValue], (newValue, oldValue) => {
  if (newValue !== oldValue)
    fetchGetUserRechargeRecord()
})
</script>

<template>
  <div class="sp-record">
    <NavBar title="入金記錄" />

    <section class="sp-record__panel">
      <div class="sp-record__tabs">
        <button
          v-for="item in depositTypeList"
          :key="item.value"
          type="button"
          class="sp-record__tab"
          :class="{ 'sp-record__tab--on': state.depositValue === item.value }"
          @click="changeDepositType(item.value)"
        >
          {{ item.label }}
        </button>
      </div>

      <p class="sp-record__hint">
        當前系統支持查詢最近 7 天的交易詳情
      </p>

      <div v-if="state.depositValue === 1" class="sp-record__chips-wrap">
        <div class="sp-record__chips">
          <button
            v-for="item in statusList"
            :key="item.value"
            type="button"
            class="sp-record__chip"
            :class="{ 'sp-record__chip--on': state.statusValue === item.value }"
            @click="changeStatusType(item.value)"
          >
            {{ item.label }}
          </button>
        </div>
      </div>

      <div v-else-if="state.depositValue === 2" class="sp-record__extra">
        <van-field
          v-model="state.choose_date"
          readonly
          class="sp-record__field"
          label="時間"
          placeholder="點擊選擇日期"
          @click="state.showPicker = true"
        />
        <van-popup v-model:show="state.showPicker" position="bottom">
          <van-date-picker
            v-model="state.picker_date"
            title="選擇日期"
            :max-date="new Date()"
            @cancel="state.showPicker = false"
            @confirm="handleDateConfirm"
          />
        </van-popup>
      </div>

      <div v-else-if="state.depositValue === 3" class="sp-record__extra">
        <van-field
          v-model="state.order_id"
          class="sp-record__field sp-record__field--search"
          center
          clearable
          placeholder="請輸入訂單號"
        >
          <template #button>
            <van-button size="small" type="primary" @click="handleSearch">
              搜索
            </van-button>
          </template>
        </van-field>
      </div>
    </section>

    <van-list
      v-model:loading="state.loading"
      class="sp-record__list"
      :finished="state.finished"
      @load="handleLoadPage"
    >
      <button
        v-for="(item, index) in state.recordList"
        :key="index"
        type="button"
        class="sp-record__row"
        @click="toPage(`/my/rechargeRecord/detail?order_id=${item.order_number}`)"
      >
        <span class="sp-record__main">
          <em class="sp-record__time">{{ item.created_at }}</em>
          <strong>入金</strong>
          <span class="sp-record__status">{{ rechargeStatusType[item.status] }}</span>
        </span>
        <span class="sp-record__amount">{{ handleMoneySymbol(item.money) }}</span>
        <i class="sp-record__chev">›</i>
      </button>
    </van-list>

    <NotData v-if="!state.recordList.length && !state.loading && state.finished" />
  </div>
</template>

<style scoped lang="scss">
.sp-record {
  width: 100%;
  max-width: 100%;
  min-height: 100%;
  overflow-x: hidden;
  padding-bottom: 24px;
  background: #F3F4F6;

  &__panel {
    padding: 16px;
    background: #fff;
    border-bottom: 1px solid #E6E8EB;
  }

  &__tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0;
    padding: 3px;
    background: #F3F4F6;
    border-radius: 4px;
  }

  &__tab {
    height: 36px;
    color: #8A8F98;
    font-size: 13px;
    line-height: 36px;
    text-align: center;
    background: transparent;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &--on {
      color: #fff;
      font-weight: 600;
      background: #D0121A;
    }
  }

  &__hint {
    margin: 12px 0 0;
    color: #8A8F98;
    font-size: 12px;
    line-height: 1.45;
  }

  &__chips-wrap {
    margin-top: 12px;
  }

  &__chips {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  &__chip {
    height: 36px;
    color: #666;
    font-size: 13px;
    background: #F3F4F6;
    border: 1px solid transparent;
    border-radius: 4px;
    cursor: pointer;

    &--on {
      color: #D0121A;
      font-weight: 600;
      background: #fff;
      border-color: #D0121A;
    }
  }

  &__extra {
    margin-top: 12px;
  }

  &__field {
    padding: 10px 12px;
    background: #F3F4F6;
    border: 1px solid #E6E8EB;
    border-radius: 4px;

    &--search {
      padding: 4px 8px 4px 12px;
    }
  }

  &__list {
    background: #fff;
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr auto auto;
    gap: 10px;
    align-items: center;
    width: 100%;
    padding: 14px 16px;
    text-align: left;
    background: #fff;
    border: none;
    border-top: 1px solid #EEEFF1;
    cursor: pointer;

    &:active {
      background: #F3F4F6;
    }
  }

  &__main {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;

    em {
      font-size: 12px;
      font-style: normal;
      color: #8A8F98;
    }

    strong {
      font-size: 15px;
      font-weight: 700;
      color: #1C1C1C;
    }
  }

  &__status {
    font-size: 12px;
    color: #8A8F98;
  }

  &__amount {
    flex-shrink: 0;
    font-size: 16px;
    font-weight: 700;
    color: #D0121A;
  }

  &__chev {
    color: #D0121A;
    font-size: 22px;
    font-style: normal;
    line-height: 1;
  }

  :deep(.sp-record__field.van-cell::after) {
    display: none;
  }

  :deep(.sp-record__field .van-field__label) {
    width: 3em;
    color: #666;
  }

  :deep(.van-button--small) {
    height: 32px;
    border-radius: 4px;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
