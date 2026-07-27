<script setup lang="ts">
import {
  type ApiLineItem,
  getApiLineList,
  getApiUrl,
  switchApiLine,
} from '~/common/apiLines'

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
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
                <path fill="currentColor" d="M4 1h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1m0 8h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1m0 8h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1M6 3v2h2V3zm0 8v2h2v-2zm0 8v2h2v-2zm4-16v2h2V3zm0 8v2h2v-2zm0 8v2h2v-2z" />
              </svg>
            </span>
            <span class="line-name">{{ item.name }}</span>
          </div>
          <span class="line-arrow">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 18l6-6l-6-6" />
            </svg>
          </span>
        </div>
      </div>
      <template #reference>
        <button type="button" class="switch-btn">
          <span class="switch-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
              <path fill="currentColor" d="M12 21q-.425 0-.712-.288T11 20t.288-.712T12 19t.713.288T13 20t-.288.713T12 21m-3.55-3.5L7 16.05q1.975-1.95 4.625-2.975T17 12v2q-2.2.15-4.175.987T8.45 17.5M4.9 13.9L3.5 12.45Q7.2 8.85 12 8.425T20.5 10.9l-1.45 1.45q-3.35-1.85-7.05-1.85t-7.1 1.9m-2.5-2.45L1 10Q5.55 5.5 12 5.25T23 10l-1.4 1.45Q17.5 7.5 12 7.5T2.4 11.45" />
            </svg>
          </span>
          切换线路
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
  border: none;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.12);
  color: #333;
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}

.switch-icon {
  display: inline-flex;
  color: #2563eb;
}

.line-menu {
  min-width: 148px;
  padding: 6px 0;
}

.line-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  padding: 0 14px;
  cursor: pointer;

  &:active {
    background: #f5f8ff;
  }

  &.active {
    .line-name,
    .line-icon {
      color: #2563eb;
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
  color: #666;
}

.line-name {
  font-size: 14px;
  color: #333;
}

.line-arrow {
  display: inline-flex;
  color: #ccc;
}
</style>
