<script setup lang="ts">
import { Vue3SeamlessScroll } from 'vue3-seamless-scroll'
import { randomName } from '~/utils/tools'
const { t } = useI18n()

const typeStyleMap: Record<string, string> = {
  高空: 'tag-high',
  高: 'tag-high',
  高多: 'tag-high',
  低: 'tag-low',
  空: 'tag-low',
  低空: 'tag-low',
  低多: 'tag-low',
  多: 'tag-mid',
}

const typeI18nKey: Record<string, string> = {
  高空: 'market.dirHighShort',
  高: 'market.dirHigh',
  高多: 'market.dirHighLong',
  低: 'market.dirLow',
  空: 'market.dirShort',
  低空: 'market.dirLowShort',
  低多: 'market.dirLowLong',
  多: 'market.dirLong',
}

function generateItem(num = 19) {
  const types = ['高空', '高', '低', '空', '高多', '低空', '低多', '多']
  const data = []
  for (let i = 0; i < num; i++) {
    data.push({
      label: randomName(),
      value: (Math.random() * 100000 + 100).toFixed(2),
      type: types[Math.floor(Math.random() * 8)],
    })
  }
  return data
}

const list = generateItem()

function getTagClass(type: string) {
  return typeStyleMap[type] || 'tag-mid'
}

function typeLabel(type: string) {
  return t(typeI18nKey[type] || 'market.dirLong')
}
</script>

<template>
  <div class="dynamic-table w-full overflow-hidden">
    <div class="dynamic-table__header">
      <span class="col-user">{{ t('market.user') }}</span>
      <span class="col-type">{{ t('market.category') }}</span>
      <span class="col-profit">{{ t('market.currentProfit') }}</span>
    </div>

    <div class="dynamic-table__body">
      <Vue3SeamlessScroll
        :list="list"
        :hover="true"
        :single-height="46"
        direction="down"
        class="warp"
      >
        <ul>
          <li
            v-for="(item, index) in list"
            :key="`${item.label}-${index}`"
            class="dynamic-table__row"
            :class="{ 'dynamic-table__row--alt': index % 2 === 1 }"
          >
            <span class="col-user">{{ item.label }}</span>
            <span class="col-type">
              <em class="type-tag" :class="getTagClass(item.type)">{{ typeLabel(item.type) }}</em>
            </span>
            <span class="col-profit">{{ item.value }}</span>
          </li>
        </ul>
      </Vue3SeamlessScroll>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.dynamic-table {
  height: calc(100vh - 470px);
  min-height: 220px;

  &__header {
    display: flex;
    align-items: center;
    height: 42px;
    padding: 0 12px;
    border-radius: 10px;
    background: #FFF7F0;
    font-size: 13px;
    font-weight: 600;
    color: #888;
  }

  &__body {
    flex: 1;
    overflow: hidden;
  }

  &__row {
    display: flex;
    align-items: center;
    height: 46px;
    padding: 0 12px;
    font-size: 14px;
    color: #444;

    &--alt {
      background: #FFFCFA;
    }
  }
}

.col-user {
  flex: 1.2;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.col-type {
  flex: 0.8;
  text-align: center;
}

.col-profit {
  flex: 1;
  text-align: right;
  font-weight: 600;
  color: #FF6600;
}

.type-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 42px;
  height: 24px;
  padding: 0 8px;
  border-radius: 12px;
  font-style: normal;
  font-size: 12px;
  font-weight: 600;
}

.tag-high {
  color: #00B578;
  background: rgba(0, 181, 120, 0.1);
}

.tag-low {
  color: #FF6B4A;
  background: rgba(255, 107, 74, 0.1);
}

.tag-mid {
  color: #E07A3A;
  background: rgba(255, 136, 68, 0.12);
}
</style>
