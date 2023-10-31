<script lang="ts" setup>
import { showToast } from 'vant'
import randomTradeCount from './randomTradeCount.vue'
import { setStorage } from '~/utils/storage'

const props = defineProps({
  room: {
    type: Object,
    default: () => ({}),
  },
})
const router = useRouter()
function toPage(room: any) {
  setStorage('room', room)
  const userStore = useUserStore()
  if (room.min_enter - userStore.balance > 0) {
    showToast(`入室に必要な最低ポイント${room.min_enter}`)
    return
  }

  router.push({
    path: '/trade/roomDetail',
    query: {
      id: room.id,
      label: room.title,
    },
  })
}
</script>

<template>
  <div class="row position-relative mb-[10px] h-[105px] w-[260px] overflow-hidden bg-white" @click="toPage(props.room)">
    <div class="h-[64px] w-full flex-between-center flex-1 bg-white px-[30px] text-[16px]">
      <div class="flex-col-center">
        <span class="font-semibold text-[#FF9933]">{{ formatMoney1(props.room.min_enter.toFixed(2)) }}</span>
        <span class="mt-[10px] text-[14px]">入国通貨(￥)</span>
      </div>
      <div class="flex-col-center">
        <span class="font-semibold text-[#FF9933]">{{ formatMoney1(props.room.min_bet.toFixed(2)) }}</span>
        <span class="mt-[10px] text-[14px]">単一のサブスクリプション(￥)</span>
      </div>
    </div>
    <div
      class="h-[40px] flex-between-center px-[10px]" :style="{
        backgroundColor: props.room.bg,
      }"
    >
      <div class="flex-start-center">
        <span
          class="icon display-block h-[36px] w-[36px] bg-cover"
          :style="{ backgroundImage: `url(${props.room.icon})`, backgroundPosition: 'center' }"
        ></span>
        <span class="ml-[5px] text-[16px] font-medium text-[#4C4C4C]">{{ props.room.title }}</span>
      </div>
      <randomTradeCount :room="props.room" />
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
