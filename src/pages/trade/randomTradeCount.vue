<script lang="ts" setup>
const props = defineProps({
  room: {
    type: Object,
    default: () => ({}),
  },
})
console.log(props.room, 'asdf')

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
  <div class="flex items-center rounded-5 bg-[#fff] text-sm text-[#7c8da7]">
    <span class="px-[10px] line-height-[20px] text-[#7c8da7]">交易人數</span>
    <span class="flex-1 px-[20px]">{{ showValue }}</span>
    <div class="h-[20px] w-[120px] flex-1 rounded-5 bg-[#7D8CBB] text-center lh-[20px] text-[#fff]">
      立即買入
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
