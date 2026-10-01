<script setup lang="ts">
import tradeSuccess from '~/assets/images/user/trade_success.png'
import tradeError from '~/assets/images/user/trade_error.png'
const { t } = useI18n()
const { roomType, tradeStatusType } = useTypeLabels()

const route = useRoute()
const state = reactive({
  detail: {} as any,
})

async function fetchGetUserOrderRecord() {
  const res = await getUserOrderRecord({
    order_id: Number(route.query.order_id),
    limit: 10,
    page: 1,
  })
  if (res.code === 200)
    state.detail = res.data
}

onMounted(() => {
  fetchGetUserOrderRecord()
})
</script>

<template>
  <div class="record-page w-full">
    <NavBar :title="t('record.trade')" />
    <div v-if="state.detail.change_money" class="w-full">
      <div class="w-full flex-col-center bg-white p-[20px]">
        <img :src="state.detail.change_money > 0 ? tradeSuccess : tradeError" class="m-auto w-[20%]" alt="" />
        <span
          class="my-[14px] text-xxl font-500"
          :class="state.detail.change_money > 0 ? 'text-[#00c608]' : 'text-[#FF6600]'"
        >{{ handleMoneySymbol(state.detail.change_money) }}</span>
      </div>

      <div class="mt-[8px] w-full bg-white">
        <van-cell-group>
          <van-cell :title="t('record.hall')" :value="roomType[state.detail.room_id]" />
          <van-cell :title="t('record.pnl')" :value="state.detail.change_money" />
          <van-cell :title="t('record.issue')" :value="state.detail.issue" />
          <van-cell :title="t('common.content')" :value="state.detail.bet" />
          <van-cell :title="t('record.currency')" :value="state.detail.money" />
          <van-cell :title="t('common.status')" :value="tradeStatusType[state.detail.status]" />
          <van-cell :title="t('common.date')" :value="state.detail.created_at" />
        </van-cell-group>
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
