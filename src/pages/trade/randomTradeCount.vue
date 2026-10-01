<script lang="ts" setup>
const { t } = useI18n()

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
  <div class="trade-count">
    <span class="trade-count__label">{{ t('trade.traders') }}</span>
    <span class="trade-count__value">{{ formatAmount(showValue, 0) }}</span>
  </div>
</template>

<style lang="scss" scoped>
.trade-count {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  line-height: 1.2;

  &__label {
    font-size: 11px;
    color: #999;
  }

  &__value {
    margin-top: 2px;
    font-size: 13px;
    font-weight: 600;
    color: #666;
  }
}
</style>
