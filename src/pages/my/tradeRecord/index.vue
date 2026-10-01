<script setup lang="ts">
const { t } = useI18n()
const { roomType } = useTypeLabels()
const roomOptions = ref<{ label: string, value: number }[]>([])
// const roomImageType: Record<number, string> = {
//   5: icon_bin_pt,
//   4: icon_bin_gb,
//   3: icon_bin_vip,
//   2: icon_bin_zs,
// }

const state = reactive({
  recordValue: 1,
  binValue: 0,
  timeValue: 1,
  loading: false,
  finished: false,
  page: 1,
  limit: 10,
  recordList: [] as any,
  room_id: undefined as any,
  date_id: undefined as any,
})
const router = useRouter()
const recordTypeList = computed(() => [
  { label: t('record.tradePosition'), value: 1 },
  { label: t('common.timeSelect'), value: 2 },
])

const timeTypeList = computed(() => [
  { label: t('common.yesterday'), value: 2 },
  { label: t('common.today'), value: 1 },
  { label: t('common.last7days'), value: 3 },
])

const binTypeList = computed(() => [
  { label: t('common.all'), value: 0 },
  ...roomOptions.value,
])

function changeRecordType(type: number) {
  if (type !== state.recordValue) {
    initState()
    state.recordValue = type
  }
  if (type === 2) { // 初次切换到时间选择
    state.date_id = 1
    fetchGetUserOrderRecord()
  }
}

function changeBinType(type: number) {
  if (type !== state.binValue) {
    initState()
    state.binValue = type
    state.room_id = type === 0 ? undefined : type
  }
}

function changeTimeType(type: number) {
  if (type !== state.timeValue) {
    initState()
    state.timeValue = type
    state.date_id = type
  }
}

function toPage(path: string) {
  router.push(path)
}

function initState() {
  state.page = 1
  state.recordList = []
  state.loading = false
  state.finished = false
  state.date_id = undefined
  state.room_id = undefined
}

async function fetchGetRooms() {
  const res = await getRooms()
  if (res.code === 200) {
    const list = res.data.data?.map((item: any) => {
      return {
        label: item.title,
        value: item.id,
      }
    })
    roomOptions.value = list || []
  }
}

async function fetchGetUserOrderRecord() {
  state.loading = true
  const res = await getUserOrderRecord({
    room_id: state.room_id,
    date_id: state.date_id,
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

function handleLoadPage() {
  state.page = state.page + 1
  fetchGetUserOrderRecord()
}

onMounted(() => {
  fetchGetUserOrderRecord()
  fetchGetRooms()
})
watch(() => [state.binValue, state.timeValue], (newValue, oldValue) => {
  if (newValue !== oldValue)
    fetchGetUserOrderRecord()
})
</script>

<template>
  <div class="record-page w-full">
    <NavBar :title="t('record.trade')" />

    <div class="w-full bg-white p-[20px]">
      <div class="flex-start-center border-b-solid border-light pb-[20px]">
        <div
          v-for="(item, index) in recordTypeList"
          :key="index"
          class="chip mr-[15px] h-[30px] flex-center rounded-[15px] bg-assist9 px-[18px]"
          :class="state.recordValue === item.value ? 'chip-active' : ''"
          @click="changeRecordType(item.value)"
        >
          {{ item.label }}
        </div>
      </div>
      <p class="my-[14px] text-sm">
        {{ t('common.recent7') }}
      </p>

      <div v-if="state.recordValue === 1" class="w-full flex-start-center-warp">
        <div
          v-for="(item, index) in binTypeList"
          :key="index"
          class="chip mb-[10px] mr-[10px] h-[28px] flex-center rounded-[14px] bg-assist9 px-[18px]"
          :class="state.binValue === item.value ? 'chip-active' : ''"
          @click="changeBinType(item.value)"
        >
          {{ item.label }}
        </div>
      </div>
      <div v-else class="w-full flex-start-center-warp">
        <div
          v-for="(item, index) in timeTypeList"
          :key="index"
          class="chip mb-[10px] mr-[10px] h-[28px] flex-center rounded-[14px] bg-assist9 px-[18px]"
          :class="state.timeValue === item.value ? 'chip-active' : ''"
          @click="changeTimeType(item.value)"
        >
          {{ item.label }}
        </div>
      </div>
    </div>
    <van-list
      v-model:loading=" state.loading"
      :finished="state.finished"

      @load="handleLoadPage"
    >
      <div
        v-for="(item, index) in state.recordList" :key="index"
        class="record-card mt-[8px] w-full bg-white p-[20px]"
        @click="toPage(`/my/tradeRecord/detail?order_id=${item.id}`)"
      >
        <div class="flex-between-center">
          <div class="flex-col-center-start flex-auto">
            <span class="text-sm text-assist8">{{ item.created_at }}</span>
            <span class="mt-[6px]">{{ roomType[item.room_id] }}</span>
          </div>
          <div class="mr-[10px] flex-col-center-end">
            <span class="mb-[6px] text-[#FF6600]" :class="item.change_money > 0 ? 'text-[#00c608]' : ''">{{ item.status === 3 ? t('type.matching') : item.change_money }}</span>
            <span class="text-sm text-assist8">{{ item.issue }}</span>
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
