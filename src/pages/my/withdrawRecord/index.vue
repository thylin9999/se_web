<script setup lang="ts">
import dayjs from 'dayjs'
const { t } = useI18n()
const { withdrawStatusType } = useTypeLabels()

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
const depositTypeList = computed(() => [
  { label: t('record.orderStatus'), value: 1 },
  { label: t('record.orderDate'), value: 2 },
  { label: t('common.orderNo'), value: 3 },
])

const statusList = computed(() => [
  { label: t('common.all'), value: 0 },
  { label: t('record.withdrawOk'), value: 1 },
  { label: t('record.withdrawFail'), value: 2 },
  { label: t('type.applying'), value: 3 },
])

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
async function fetchGetUserWithdrawRecord() {
  state.loading = true
  const res = await getUserWithdrawRecord({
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
  fetchGetUserWithdrawRecord()
}
function handleSearch() {
  initState()
  fetchGetUserWithdrawRecord()
}

onMounted(() => {
  fetchGetUserWithdrawRecord()
})
watch(() => [state.start_date, state.statusValue, state.depositValue], (newValue, oldValue) => {
  if (newValue !== oldValue)
    fetchGetUserWithdrawRecord()
})
</script>

<template>
  <div class="record-page w-full">
    <NavBar :title="t('record.withdraw')" />
    <div class="w-full bg-white p-[20px]">
      <div class="flex-start-center border-b-solid border-light pb-[20px]">
        <div
          v-for="(item, index) in depositTypeList"
          :key="index"
          class="chip mr-[15px] h-[30px] flex-center rounded-[15px] bg-assist9 px-[18px]"
          :class="state.depositValue === item.value ? 'chip-active' : ''"
          @click="changeDepositType(item.value)"
        >
          {{ item.label }}
        </div>
      </div>
      <p class="my-[14px] text-sm">
        {{ t('common.recent7') }}
      </p>

      <div v-if="state.depositValue === 1" class="w-full flex-start-center-warp">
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
      <div v-else-if="state.depositValue === 2" class="w-full">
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
      <div v-else-if="state.depositValue === 3" class="border-b-solid border-light">
        <van-cell-group inset>
          <van-field
            v-model="state.order_id"
            center
            clearable
            :placeholder="t('common.pleaseOrderNo')"
          >
            <template #button>
              <van-button size="small" type="primary" @click="handleSearch">
                {{ t('common.search') }}
              </van-button>
            </template>
          </van-field>
        </van-cell-group>
      </div>
    </div>

    <van-list
      v-model:loading=" state.loading"
      :finished="state.finished"

      @load="handleLoadPage"
    >
      <div v-for="(item, index) in state.recordList" :key="index" class="record-card mt-[8px] w-full bg-white p-[20px]" @click="toPage(`/my/withdrawRecord/detail?order_id=${item.order_number}`)">
        <div class="flex-between-center">
          <div class="flex-col-center-start flex-auto">
            <span class="text-sm text-assist8">{{ item.created_at }}</span>
            <span class="type-after mt-[6px]">{{ t('home.withdraw') }}</span>
          </div>
          <div class="mr-[10px] flex-col-center-end">
            <span class="mb-[6px] text-[#FF6600]">{{ handleMoneySymbol(item.money) }}</span>
            <span class="text-sm text-assist8">{{ withdrawStatusType[item.status] }}</span>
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
