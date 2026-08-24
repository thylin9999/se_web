<script setup lang="ts">
import { showSuccessToast } from 'vant'
import trade_success from '~/assets/images/user/trade_success.png'

const router = useRouter()
const route = useRoute()
const state = reactive({
  detail: {} as any,
})

async function fetchGetUserTerminalRecord() {
  const res = await getUserTerminalRecord({
    id: Number(route.query.order_id),
    limit: 10,
    page: 1,
  })
  if (res.code === 200)
    state.detail = res.data
}

// 赎回
async function withdrawBack() {
  const { code, msg } = await getTerminalRecord({ invest_id: state.detail.id })
  if (code === 200) {
    showSuccessToast(msg)
    router.push({
      path: '/my/terminalRecord',
    })
  }
}

const isFinished = computed(() => state.detail?.type === 2)
onMounted(() => {
  fetchGetUserTerminalRecord()
})
</script>

<template>
  <div class="record-page w-full">
    <NavBar title="定期詳情詳情" />
    <div class="w-full">
      <div class="w-full bg-white p-[20px]">
        <div class="w-full flex-col-center">
          <img :src="trade_success" class="m-auto w-[20%]" alt="" />
          <span class="my-[14px] text-xxl font-500 text-[#FF6600]">+ {{ state.detail?.balance }}</span>
        </div>
      </div>

      <div class="mt-[8px] w-full bg-white">
        <van-cell-group>
          <!--          <van-cell title="用戶名" value="入金" /> -->
          <van-cell title="轉入狀態" :value="terminalStatusType[state.detail?.type]" />
          <van-cell title="轉入金額" :value="state.detail?.balance" />
          <van-cell title="預計獲利" :value="state.detail?.estimate" />
          <van-cell title="轉入時間" :value="state.detail?.created_at" />
          <van-cell title="截止日期" :value="state.detail?.end_date" />
        </van-cell-group>
      </div>
      <div v-if="isFinished" class="mt-[30px] w-full px-[20px]">
        <van-button round block type="primary" @click="withdrawBack">
          出金
        </van-button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.record-page {
  min-height: 100%;
  background: #FFF7F0;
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
