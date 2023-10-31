<script setup lang="ts">
import icon_record_dq from '~/assets/images/icons/icon_record_dq.png'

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
  <div class="w-full">
    <NavBar title="定期的な記録" />
    <div class="px-[15px] pt-[10px]">
      <van-list v-model:loading="state.loading" :finished="state.finished" @load="handleLoadPage">
        <div
          v-for="(item, index) in state.recordList" :key="index"
          class="card mb-[10px] w-full border-b-solid border-light bg-white px-[20px] py-[10px]"
          @click="toPage(`/my/terminalRecord/detail?order_id=${item.id}`)"
        >
          <div class="flex-between-center">
            <div class="mr-[6px]">
              <img :src="icon_record_dq" class="w-[36px]" alt="" />
            </div>
            <div class="flex-col-center-start flex-auto">
              <span class="mb-[6px] text-[14px] text-[#333]">転入</span>
              <span class="text-sm text-assist8">{{ item.created_at }}</span>
            </div>
            <div class="mr-[10px] flex-col-center-end">
              <span class="mb-[6px] text-[14px] text-[#333]">{{ formatMoney1(item.balance) }}</span>
              <span class="text-sm text-assist8">{{ terminalStatusType[item.type] }}</span>
            </div>
            <div i-carbon:chevron-right class="text-lg text-assist8"></div>
          </div>
        </div>
      </van-list>
      <NotData v-if="!state.recordList.length && !state.loading && state.finished" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card {
  background: #FFFFFF;
  box-shadow: 0 0 6px 0 rgba(0, 0, 0, 0.10);
  border-radius: 8px;
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
