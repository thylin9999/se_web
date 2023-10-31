<script setup lang="ts">
import { showSuccessToast } from 'vant'
import tradeSuccess from '~/assets/images/user/trade_success.png'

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
  <div class="w-full">
    <NavBar title="定期记录详情" />
    <div class="w-full">
      <div class="w-full bg-white p-[20px]">
        <div class="w-full flex-col-center">
          <img :src="tradeSuccess" class="w-full" alt="" />
          <span class="my-[14px] text-xxl font-500 lh-[24px] text-assist3"> {{ formatMoney1(state.detail?.balance)
          }}</span>
        </div>
      </div>

      <div class="w-full bg-white">
        <van-cell-group>
          <van-cell title="ユーザー名" value="デポジット" />
          <van-cell title="転送ステータス" :value="terminalStatusType[state.detail?.type]" />
          <van-cell title="転送金額" :value="formatMoney1(state.detail?.balance)" />
          <van-cell title="予想収益">
            <template #value>
              <span class="text-[#ff5500]">{{ state.detail?.estimate }}</span>
            </template>
          </van-cell>
          <van-cell title="転送日時" :value="state.detail?.created_at" />
          <van-cell title="期日" :value="state.detail?.end_date" />
        </van-cell-group>
      </div>
      <div v-if="isFinished" class="mt-[30px] w-full bg-white px-[20px]">
        <van-button round block class="!text-[15px]" color="#FF5500" @click="withdrawBack">
          償還
        </van-button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

<route lang="yaml">
meta:
  layout: user
</route>
