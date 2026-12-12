<script setup lang="ts">
import { showConfirmDialog, showSuccessToast } from 'vant'

const common = useCommonStore()
const router = useRouter()

function toPage(path: string) {
  router.push(path)
}

function clearCache() {
  showConfirmDialog({
    title: '溫馨提示',
    message: '您確定要清除緩存嗎？',
    className: 'app-dialog',
    confirmButtonText: '確定',
    cancelButtonText: '取消',
    confirmButtonColor: '#D0121A',
  }).then(() => {
    common.setInitLoad(true)
  }).catch(() => {})
}

const rows = [
  { id: 'lang', title: '語言設置', value: '繁體中文', action: null as (() => void) | null },
  { id: 'cache', title: '清除緩存', value: '', action: clearCache },
  { id: 'ver', title: '當前版本', value: 'v12.06', action: null },
]

async function fetchUserLoginOut() {
  const res = await userLoginOut()
  if (res.code === 200) {
    showSuccessToast(res.msg)
    userToken.clearToken()
    toPage('/')
  }
}
</script>

<template>
  <div class="sp-setting">
    <NavBar title="設置" />

    <section class="sp-setting__sheet">
      <p class="sp-setting__kicker">
        一般
      </p>
      <button
        v-for="item in rows"
        :key="item.id"
        type="button"
        class="sp-setting__row"
        :class="{ 'sp-setting__row--static': !item.action }"
        @click="item.action?.()"
      >
        <span class="sp-setting__title">{{ item.title }}</span>
        <span v-if="item.value" class="sp-setting__value">{{ item.value }}</span>
        <i v-if="item.action" class="sp-setting__chev">›</i>
      </button>
    </section>

    <div class="sp-setting__foot">
      <van-button
        class="sp-setting__logout"
        block
        type="primary"
        @click="fetchUserLoginOut"
      >
        退出登錄
      </van-button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.sp-setting {
  width: 100%;
  max-width: 100%;
  min-height: 100%;
  overflow-x: hidden;
  padding-bottom: 32px;
  background: #F3F4F6;

  &__sheet {
    width: 100%;
    background: #fff;
    border-top: 1px solid #E6E8EB;
  }

  &__kicker {
    margin: 0;
    padding: 16px 16px 8px;
    color: #8A8F98;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr auto auto;
    gap: 8px;
    align-items: center;
    width: 100%;
    padding: 14px 16px;
    text-align: left;
    background: #fff;
    border: none;
    border-top: 1px solid #EEEFF1;
    cursor: pointer;

    &--static {
      cursor: default;
    }

    &:not(&--static):active {
      background: #F3F4F6;
    }
  }

  &__title {
    color: #1C1C1C;
    font-size: 15px;
    font-weight: 600;
  }

  &__value {
    color: #D0121A;
    font-size: 14px;
  }

  &__chev {
    color: #D0121A;
    font-size: 22px;
    font-style: normal;
    line-height: 1;
  }

  &__foot {
    box-sizing: border-box;
    width: 100%;
    padding: 40px 16px 0;
  }

  &__logout {
    height: 44px !important;
    color: #fff !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    background: #D0121A !important;
    background-image: none !important;
    border: none !important;
    border-radius: 4px !important;
  }
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
