<script setup lang="ts">
import dayjs from 'dayjs'
const { t } = useI18n()
const { billStatusType } = useTypeLabels()

const state = reactive({
  orderValue: 1,
  statusValue: 0,
  type: 0,
  start_date: undefined as any,
  picker_date: undefined,
  recordList: [] as any[],
  showPicker: false,
  choose_date: `${dayjs().format('YYYY-MM-DD')} - ${dayjs().format('YYYY-MM-DD')}`,
  loading: false,
  finished: false,
  page: 1,
  limit: 10,
})
const router = useRouter()
const orderTypeList = computed(() => [
  { label: t('record.orderStatus'), value: 1 },
  { label: t('record.orderDate'), value: 2 },
])

const statusList = computed(() => [
  { label: t('common.all'), value: 0 },
  { label: t('type.subscribe'), value: 1 },
  { label: t('type.deposit'), value: 2 },
  { label: t('type.matchOk'), value: 3 },
  { label: t('home.withdraw'), value: 4 },
  { label: t('type.withdrawBack'), value: 5 },
  { label: t('type.adjustAdd'), value: 6 },
  { label: t('type.gift'), value: 7 },
  { label: t('type.adjustSub'), value: 8 },
  { label: t('type.yuebao15'), value: 9 },
  { label: t('type.investOut'), value: 10 },
  { label: t('type.yuebao30'), value: 11 },
  { label: t('type.crypto'), value: 12 },
])

function initState() {
  state.page = 1
  state.recordList = []
  state.loading = false
  state.finished = false
  state.type = 0
  state.start_date = undefined
}

function toPage(path: string) {
  router.push(path)
}

function changeOrderType(type: number) {
  if (type !== state.orderValue) {
    initState()
    state.orderValue = type
    if (type === 2)
      state.start_date = dayjs().format('YYYY-MM-DD')
  }
}
function changeStatusType(type: number) {
  if (type !== state.statusValue) {
    initState()
    state.statusValue = type
    state.type = type
  }
}
function handleDateConfirm(value: any) {
  initState()
  state.choose_date = `${value.selectedValues.join('-')} - ${dayjs().format('YYYY-MM-DD')}`
  state.start_date = value.selectedValues.join('-')
  state.showPicker = false
}
async function fetchGetUserBillRecord() {
  state.loading = true
  const res = await getUserBillRecord({
    type: state.type,
    start_date: state.start_date,
    limit: state.limit,
    page: state.page,
  })
  if (res.code === 200) {
    state.loading = false
    state.recordList = [...state.recordList, ...res.data.data]
    if (state.recordList.length >= res.data.total)
      state.finished = true
  }
}

function handleLoadPage() {
  state.page = state.page + 1
  fetchGetUserBillRecord()
}

onMounted(() => {
  fetchGetUserBillRecord()
})

watch(() => [state.start_date, state.statusValue, state.orderValue], (newValue, oldValue) => {
  if (newValue !== oldValue)
    fetchGetUserBillRecord()
})
</script>

<template>
  <div class="record-page w-full">
    <NavBar :title="t('record.ledger')" />

    <div class="w-full bg-white p-[20px]">
      <div class="flex-start-center border-b-solid border-light pb-[20px]">
        <div
          v-for="(item, index) in orderTypeList"
          :key="index"
          class="chip mr-[15px] h-[30px] flex-center rounded-[15px] bg-assist9 px-[18px]"
          :class="state.orderValue === item.value ? 'chip-active' : ''"
          @click="changeOrderType(item.value)"
        >
          {{ item.label }}
        </div>
      </div>
      <p class="my-[14px] text-sm">
        {{ t('common.recent7') }}
      </p>

      <div v-if="state.orderValue === 1" class="w-full flex-start-center-warp">
        <div
          v-for="(item, index) in statusList"
          :key="index"
          class="chip mb-[10px] mr-[10px] h-[28px] flex-center rounded-[14px] bg-assist9 px-[18px]"
          :class="state.statusValue === item.value ? 'chip-active' : ''"
          @click="changeStatusType(item.value)"
        >
          {{ item.label }}
        </div>
      </div>
      <div v-else>
        <van-field
          v-model="state.choose_date"
          readonly
          :label="t('common.timeSelect')"
          :placeholder="t('common.clickChooseTime')"
          @click="state.showPicker = true"
        />
        <van-popup v-model:show="state.showPicker" position="bottom">
          <van-date-picker
            v-model="state.picker_date"
            :title="t('common.chooseDate')"
            :max-date="new Date()"
            @cancel="state.showPicker = false"
            @confirm="handleDateConfirm"
          />
        </van-popup>
      </div>
    </div>

    <van-list
      v-model:loading="state.loading"
      :finished="state.finished"
      @load="handleLoadPage"
    >
      <div v-for="(item, index) in state.recordList" :key="index" class="record-card mt-[8px] w-full bg-white p-[20px]" @click="toPage(`/my/ledgerRecord/detail?id=${item.id}`)">
        <div class="flex-between-center">
          <div class="flex-col-center-start flex-auto">
            <span class="text-sm text-assist8">{{ item.created_at }}</span>
            <span class="mt-[6px]">{{ billStatusType[item.type] }}</span>
          </div>
          <div class="mr-[10px] flex-col-center-end">
            <span class="text-sm text-assist8">{{ item.order_number }}</span>
            <span class="mt-[10px] text-[#FF6600]" :class="item.balance > 0 ? 'text-[#00c608]' : 'main-color'">¥ {{ handleMoneySymbol(item.balance) }}</span>
          </div>
          <div i-carbon:chevron-right class="text-lg text-[#FF6600]"></div>
        </div>
      </div>
    </van-list>
    <NotData v-if="!state.recordList.length && !state.loading && state.finished" />
  </div>
</template>

<style scoped lang="scss">
.record-page {
  min-height: 100%;
  background: #FFF7F0;
}

.chip-active {
  background: #fff !important;
  border: 1px solid #FF6600;
  color: #FF6600;
}

.record-card {
  border-bottom: 1px solid rgba(255, 102, 0, 0.08);
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
