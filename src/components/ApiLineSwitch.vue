<script setup lang="ts">
import {
  type ApiLineItem,
  getApiLineList,
  getApiUrl,
  switchApiLine,
} from '~/common/apiLines'

const { t } = useI18n()
const showPopover = ref(false)
const lineList = getApiLineList()
const currentUrl = ref(getApiUrl())

function onSelect(item: ApiLineItem) {
  showPopover.value = false
  if (item.url === currentUrl.value)
    return
  switchApiLine(item.url)
}
</script>

<template>
  <div class="api-line-switch" @click.stop>
    <van-popover
      v-model:show="showPopover"
      placement="bottom-end"
      :offset="[0, 8]"
      :show-arrow="false"
      class="api-line-popover"
    >
      <div class="line-menu">
        <div
          v-for="item in lineList"
          :key="item.url"
          class="line-item"
          :class="{ active: item.url === currentUrl }"
          @click="onSelect(item)"
        >
          <div class="line-left">
            <span class="line-icon">
              <div i-carbon:data-center class="text-[18px]"></div>
            </span>
            <span class="line-name">{{ t('common.lineN', { n: item.id }) }}</span>
          </div>
          <span class="line-arrow">
            <div i-carbon:chevron-right class="text-[16px]"></div>
          </span>
        </div>
      </div>
      <template #reference>
        <button type="button" class="switch-btn">
          <span class="switch-icon">
            <div i-carbon:network-3 class="text-[14px]"></div>
          </span>
          {{ t('common.switchLine') }}
        </button>
      </template>
    </van-popover>
  </div>
</template>

<style scoped lang="scss">
.api-line-switch {
  display: inline-flex;
  position: relative;
  z-index: 20;
}

.switch-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 12px;
  border: 1px solid rgba(255, 153, 85, 0.18);
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(255, 136, 68, 0.12);
  color: #555;
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease;

  &:active {
    transform: scale(0.98);
    background: #FFFAF5;
  }
}

.switch-icon {
  display: inline-flex;
  color: #FF9955;
}

.line-menu {
  min-width: 156px;
  padding: 6px 0;
}

.line-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  padding: 0 14px;
  cursor: pointer;
  transition: background 0.15s ease;

  &:active {
    background: #FFF7F0;
  }

  &.active {
    background: #FFFAF5;

    .line-name,
    .line-icon {
      color: #E07A3A;
    }

    .line-arrow {
      color: #FF9955;
    }
  }
}

.line-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.line-icon {
  display: inline-flex;
  color: #999;
}

.line-name {
  font-size: 14px;
  color: #444;
}

.line-arrow {
  display: inline-flex;
  color: #CCC;
}

/* 仅作用于线路切换 popover，避免全局 .van-popup 样式污染 */
:deep(.api-line-popover.van-popover) {
  background: transparent;
}

:deep(.api-line-popover .van-popover__content) {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(255, 136, 68, 0.12);
}
</style>
