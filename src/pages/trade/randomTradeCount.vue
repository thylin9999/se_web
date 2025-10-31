<script lang="ts" setup>
const props = defineProps({
  room: {
    type: Object,
    default: () => ({}),
  },
})

function randomCount() {
  const num = Math.floor(Math.random() * 19 + 1)
  changeShowValue(num)
}
const showValue = ref(props.room.scope_big)
function changeShowValue(num: number) {
  const total = showValue.value + num
  if (total - props.room.scope_max > 0) {
    showValue.value = props.room.scope_big
    randomCount()
  }
  else {
    showValue.value = total
    startLoop()
  }
}
randomCount()
function startLoop() {
  setTimeout(() => {
    randomCount()
  }, 5000)
}
</script>

<template>
  <div class="flex items-center rounded-2 text-sm text-[#4B5563]">
    <!--    <img class="w-[10px]" :src="person" alt="" /> -->
    <span class="line-height-[20px] text-[#999]">線上人數</span>
    <span class="flex-1 text-[#999]">{{ showValue }} </span>
    <van-icon class="text-[#5C5C5C]" name="arrow" />
    <!--    <span>  </span> -->
    <!--    <div class="h-[30px] w-[120px] flex-1 rounded-2 bg-[#F69D03] text-center lh-[30px] text-[#fff]"> -->
    <!--      立即買入 -->
    <!--    </div> -->
  </div>
</template>

<style lang="scss" scoped></style>
