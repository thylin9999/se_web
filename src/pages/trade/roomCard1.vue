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
  console.log(userStore.balance, 'asdf')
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
  <div
    class="row flex-between position-relative mb-[10px] h-[105px] w-[260px] flex overflow-hidden bg-white pl-[7px] pt-[10px]"
    @click="toPage(props.room)"
  >
    <div class="level flex-col-center">
      <span
        class="icon display-block h-[60px] w-[60px] bg-cover"
        :style="{ backgroundImage: `url(${props.room.icon})`, backgroundPosition: 'center' }"
      ></span>
      <span class="text-[14px] font-medium">{{ props.room.title }}</span>
    </div>
    <div class="right ml-[12px] flex-1 text-[14px]">
      <div class="">
        <span class="">入国通貨(￥)</span>
        <span class="ml-[10px] font-semibold">{{ props.room.min_enter.toFixed(2) }}</span>
      </div>
      <div class="mt-[20px]">
        <span>単一のサブスクリプション(￥)</span>
        <span class="ml-[10px] font-semibold">{{ props.room.min_bet.toFixed(2) }}</span>
      </div>
    </div>
    <div
      class="trade-count position-absolute bottom-0 right-0 pb-[5px] pl-[10px] pr-[10px] pt-[5px]" :style="{
        backgroundColor: props.room.bg,
        color: props.room.text,
      }"
    >
      <randomTradeCount :room="props.room" />
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
