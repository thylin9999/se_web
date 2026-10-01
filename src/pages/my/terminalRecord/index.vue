<script setup lang="ts">
const { t } = useI18n()
const { terminalStatusType } = useTypeLabels()
const router = useRouter()
const state = reactive({
  recordList: [] as any[],
  loading: false,
  finished: false,
  page: 1,
  limit: 10,
})

function toPage(path: string) {
  router.push(path)
}

async function fetchGetUserTerminalRecord() {
  state.loading = true
  const res = await getUserTerminalRecord({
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
  fetchGetUserTerminalRecord()
}
onMounted(() => {
  fetchGetUserTerminalRecord()
})
</script>

<template>
  <div class="record-page w-full">
    <NavBar :title="t('record.terminal')" />
    <div>
      <van-list
        v-model:loading=" state.loading"
        :finished="state.finished"

        @load="handleLoadPage"
      >
        <div v-for="(item, index) in state.recordList" :key="index" class="record-card mt-[8px] w-full bg-white p-[20px]" @click="toPage(`/my/terminalRecord/detail?order_id=${item.id}`)">
          <div class="flex-between-center">
            <div class="flex-col-center-start flex-auto">
              <span class="mb-[6px]">{{ t('record.transferIn') }}</span>
              <span class="text-sm text-assist8">{{ item.created_at }}</span>
            </div>
            <div class="mr-[10px] flex-col-center-end">
              <span class="mb-[6px] text-[#FF6600]">{{ item.balance }}</span>
              <span class="text-sm text-assist8">{{ terminalStatusType[item.type] }}</span>
            </div>
            <div i-carbon:chevron-right class="text-lg text-[#FF6600]"></div>
          </div>
        </div>
      </van-list>
      <NotData v-if="!state.recordList.length && !state.loading && state.finished" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.record-page {
  min-height: 100%;
  background: #FFF7F0;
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
