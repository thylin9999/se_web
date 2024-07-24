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
        人機身份驗證，請完成驗證操作
      </div>
      <button class="p-[5px]" @click="onShow">
        點擊開始驗證>>>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>
