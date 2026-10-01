<script lang="ts" setup>
const { t } = useI18n()

const props = defineProps({
  id: {
    type: String,
  },
})

const emit = defineEmits(['changeStatus'])
const apiParams = computed(() => {
  return {
    room_id: props.id,
    pagesize: 10,
    page: 1,
  }
})

const serverTime = ref(0)
const list = ref<any[]>([])
const firtRow = ref<any>({})
const leftTime = ref(0)
const isExpand = ref(false)
let timer: any = null

const historyIssue = computed(() => list.value[0] || null)
const historyNumber = computed(() => historyIssue.value?.number || '--')

const playWayText = computed(() => {
  const way = historyIssue.value?.play_way
  if (!way)
    return '--'
  const parts = String(way).split(',')
  return parts[parts.length - 1] || way
})

function getPlayWayShort(playWay: string) {
  if (!playWay)
    return ''
  return playWay.substr(-2)
}

function toggle() {
  isExpand.value = !isExpand.value
}

function startInterval() {
  emit('changeStatus', false)
  clearInterval(timer)
  timer = setInterval(() => {
    leftTime.value--
    if (leftTime.value <= 5) {
      emit('changeStatus', true)
      if (leftTime.value <= 0) {
        clearInterval(timer)
        fetchData()
      }
    }
  }, 1000)
}

async function fetchData() {
  const { code, data } = await getIssues(apiParams.value)
  if (code === 200 && data.data.length) {
    firtRow.value = data.data[0]
    list.value = data.data.slice(1).reduce((all: any[], item: any) => {
      const nums = item.result.split(',')
      const res = nums.reduce((sum: number, num: string) => sum + Number(num), 0)
      all.push({
        ...item,
        nums,
        sum: res,
      })
      return all
    }, [])
    serverTime.value = data.server_time
    leftTime.value = firtRow.value.end_time - serverTime.value
    startInterval()
  }
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div class="issue-panel">
    <div class="issue-info">
      <div class="issue-info__left">
        <p class="issue-info__line">
          {{ t('trade.batch') }}<span class="issue-info__value">{{ firtRow.number || '--' }}</span>
        </p>
        <p class="issue-info__line">
          {{ t('trade.historySettle') }}<span class="issue-info__value">{{ historyNumber }}</span>
        </p>
      </div>
      <div class="issue-info__right">
        <div class="issue-timer">
          <div i-carbon:time class="issue-timer__icon"></div>
          <span class="issue-timer__value">{{ leftTime }}s</span>
        </div>
        <p class="issue-timer__label">
          {{ t('trade.closeCountdown') }}
        </p>
      </div>
    </div>

    <div class="quote-panel">
      <p class="quote-panel__title">
        {{ t('trade.quoteTitle') }}
      </p>

      <div v-if="historyIssue" class="quote-panel__row">
        <div class="quote-calc">
          <template v-for="(num, index) in historyIssue.nums" :key="index">
            <span class="quote-calc__num">{{ num }}</span>
            <span v-if="index !== historyIssue.nums.length - 1" class="quote-calc__op">+</span>
          </template>
          <span class="quote-calc__op">=</span>
          <span class="quote-calc__sum">{{ historyIssue.sum }}</span>
        </div>
        <div class="quote-direction" @click="toggle">
          <span>{{ playWayText }}</span>
          <div
            i-carbon:chevron-down
            class="quote-direction__arrow"
            :class="{ 'quote-direction__arrow--up': isExpand }"
          ></div>
        </div>
      </div>
      <p v-else class="quote-panel__empty">
        {{ t('trade.noSettle') }}
      </p>
    </div>

    <div
      v-if="list.length"
      class="history-rows"
      :class="{ 'history-rows--expand': isExpand }"
    >
      <div
        v-for="item in list"
        :key="item.id"
        class="history-row"
      >
        <div class="history-row__issue">
          {{ t('trade.issueNo', { n: item.number }) }}
        </div>
        <div class="history-row__result">
          <div class="history-calc">
            <div
              v-for="(num, index) in item.nums"
              :key="index"
              class="history-calc__group"
            >
              <span class="history-calc__num">{{ num }}</span>
              <span v-if="index !== item.nums.length - 1" class="history-calc__op">+</span>
            </div>
            <div class="history-calc__group">
              <span class="history-calc__op">=</span>
              <span class="history-calc__sum">{{ item.sum }}</span>
            </div>
          </div>
          <span class="history-row__tag">{{ getPlayWayShort(item.play_way) }}</span>
        </div>
      </div>

      <span class="history-toggle" @click="toggle">
        <van-icon :name="isExpand ? 'arrow-up' : 'arrow-down'" />
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.issue-panel {
  overflow: hidden;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(255, 102, 0, 0.06);
}

.issue-info {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 16px 14px;
  border-bottom: 1px solid rgba(255, 102, 0, 0.08);

  &__left {
    flex: 1;
    min-width: 0;
  }

  &__line {
    margin: 0;
    font-size: 14px;
    line-height: 1.8;
    color: #666;

    & + & {
      margin-top: 2px;
    }
  }

  &__value {
    color: #333;
    font-weight: 600;
  }

  &__right {
    flex-shrink: 0;
    text-align: right;
  }
}

.issue-timer {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #FF6600;

  &__icon {
    font-size: 16px;
  }

  &__value {
    font-size: 18px;
    font-weight: 700;
    line-height: 1;
  }

  &__label {
    margin: 6px 0 0;
    font-size: 12px;
    line-height: 1.3;
    color: #FF9955;
  }
}

.quote-panel {
  padding: 14px 16px 16px;
  border-bottom: 1px solid rgba(255, 102, 0, 0.06);

  &__title {
    margin: 0 0 14px;
    font-size: 14px;
    font-weight: 600;
    color: #444;
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  &__empty {
    margin: 0;
    font-size: 13px;
    color: #999;
  }
}

.quote-calc {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;

  &__num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 28px;
    height: 28px;
    padding: 0 6px;
    border-radius: 50%;
    background: #F5F5F5;
    color: #666;
    font-size: 14px;
    font-weight: 600;
  }

  &__op {
    color: #999;
    font-size: 14px;
  }

  &__sum {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    height: 32px;
    padding: 0 8px;
    border-radius: 50%;
    background: #FF6600;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
  }
}

.quote-direction {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  color: #666;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &__arrow {
    font-size: 16px;
    color: #999;
    transition: transform 0.2s ease;

    &--up {
      transform: rotate(180deg);
    }
  }
}

.history-rows {
  position: relative;
  z-index: 1;
  max-height: 70px;
  overflow: hidden;
  transition: max-height 0.3s ease;

  &--expand {
    max-height: 400px;
  }
}

.history-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 0;
  font-size: 14px;

  &__issue {
    color: #666;
    flex-shrink: 0;
  }

  &__result {
    display: flex;
    align-items: center;
    padding-left: 10px;
  }

  &__tag {
    margin-left: 10px;
    color: #FF6600;
    font-weight: 600;
  }
}

.history-calc {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  &__group {
    display: inline-flex;
    align-items: center;
  }

  &__num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #FFF3E8;
    color: #FF6600;
    font-size: 12px;
    line-height: 20px;
    text-align: center;
  }

  &__op {
    padding: 0 5px;
    color: #E07A3A;
    font-size: 13px;
  }

  &__sum {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 20px;
    margin-left: 5px;
    border-radius: 10px;
    background: #FF6600;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
  }
}

.history-toggle {
  position: absolute;
  top: 12px;
  right: 8px;
  color: #FF9955;
  cursor: pointer;
}
</style>
