<script setup lang="ts">
import Vcode from 'vue3-puzzle-vcode'

const { t } = useI18n()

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
  onClose() // 验证成功，手动关闭模态框
  commonStore.setVerify(true)
  const h: any = new Date().getHours()
  localStorage.setItem('verifyTime', h)
  router.push({ path: '/home' })
}
</script>

<template>
  <div class="h-full w-full flex items-center justify-center bg-[#fff]">
    <Vcode :show="isShow" @success="onSuccess" @close="onClose" />
    <div class="h-[65px] w-[60%] flex flex-col justify-between">
      <div class="text-center">
        {{ t('other.verifyTip') }}
      </div>
      <button class="p-[5px]" @click="onShow">
        {{ t('other.verifyStart') }}
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>
