<script setup lang="ts">
import Vcode from 'vue3-puzzle-vcode'

const commonStore = useCommonStore()
const isShow = ref(false)
const router = useRouter()

function onShow() {
  isShow.value = true
}

function onClose() {
  isShow.value = false
}

function onSuccess() {
  onClose()
  commonStore.setVerify(true)
  const h: any = new Date().getHours()
  localStorage.setItem('verifyTime', h)
  router.push({ path: '/home' })
}
</script>

<template>
  <div class="verify-panel">
    <Vcode :show="isShow" @success="onSuccess" @close="onClose" />
    <p class="verify-panel__text">
      人機身份驗證，請完成驗證操作
    </p>
    <button type="button" class="verify-panel__btn" @click="onShow">
      點擊開始驗證
    </button>
  </div>
</template>

<style scoped lang="scss">
.verify-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 82%;
  max-width: 320px;
  padding: 28px 20px;
  text-align: center;
  background: #fff;

  &__text {
    margin: 0 0 20px;
    color: #666;
    font-size: 15px;
    line-height: 1.5;
  }

  &__btn {
    width: 100%;
    padding: 12px 16px;
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    background: #D0121A;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
