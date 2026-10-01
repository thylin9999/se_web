<script setup lang="ts">
import copy from 'copy-to-clipboard'
import { showSuccessToast } from 'vant'
import trade_success from '~/assets/images/user/trade_success.png'
import trade_error from '~/assets/images/user/trade_error.png'
import loading_gif from '~/assets/images/user/loading.gif'
const { t } = useI18n()
const { withdrawStatusType } = useTypeLabels()

const route = useRoute()
const state = reactive({
  detail: {} as any,
})

async function fetchGetUserWithdrawRecord() {
  const res = await getUserWithdrawRecord({
    order_id: route.query.order_id,
    limit: 10,
    page: 1,
  })
  if (res.code === 200)
    state.detail = res.data.data?.[0]
}

function handleCopy(val: string) {
  copy(val)
  showSuccessToast(t('common.copySuccess'))
}

onMounted(() => {
  fetchGetUserWithdrawRecord()
})
</script>

<template>
  <div class="record-page w-full">
    <NavBar :title="t('record.withdrawDetail')" />
    <div class="w-full">
      <div class="w-full bg-white p-[20px]">
        <div v-if="state.detail?.status === 1" class="w-full flex-col-center">
          <img :src="trade_success" class="m-auto w-[30%]" alt="" />
          <span class="my-[14px] text-xxl font-500 text-[#FF6600]"> {{ handleMoneySymbol(state.detail?.money) }}</span>
        </div>
        <div v-if="state.detail?.status === 2" class="w-full flex-col-center">
          <img :src="trade_error" class="m-auto w-[20%]" alt="" />
          <span class="my-[14px] text-xxl font-500 text-[#FF6600]"> {{ handleMoneySymbol(state.detail?.money) }}</span>
        </div>
        <div v-if="state.detail?.status === 3" class="w-full flex-col-center">
          <img class="w-[75px]" :src="loading_gif" alt="" />
          <span class="my-[14px] font-500 text-[#E07A3A]">{{ t('type.applying') }}</span>
        </div>
      </div>

      <div class="mt-[8px] w-full bg-white">
        <van-cell-group>
          <van-cell :title="t('common.type')" :value="t('withdraw.title')" />
          <van-cell :title="t('record.withdrawAmount')" :value=" handleMoneySymbol(state.detail?.money)" />
          <van-cell :title="t('common.orderNo')" :value="state.detail?.order_number">
            <template #right-icon>
              <div
                class="copy-btn"
                @click="handleCopy(state.detail?.order_number)"
              >
                {{ t('common.copy') }}
              </div>
            </template>
          </van-cell>
          <van-cell :title="t('common.status')" :value="withdrawStatusType[state.detail?.status]" />
          <van-cell :title="t('record.withdrawTime')" :value="state.detail?.created_at" />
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

.copy-btn {
  margin-left: 6px;
  padding: 4px 10px;
  border-radius: 4px;
  background: #FF9955;
  color: #fff;
  font-size: 12px;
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
