<script setup lang="ts">
import { showConfirmDialog, showSuccessToast } from 'vant'

const common = useCommonStore()
const router = useRouter()

function toPage(path: string) {
  router.push(path)
}
function clearCache() {
  showConfirmDialog({
    title: '温馨提示',
    message: '您确定要清除缓存吗？',
    className: 'app-dialog',
    confirmButtonText: '确定',
  }).then((result) => {
    common.setInitLoad(true)
  })
}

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
  <div class="w-full">
    <NavBar title="设置" />
    <div class="“w-full">
      <van-cell-group>
        <van-cell title="语言设置" value="中文-简体" />
        <van-cell title="清除缓存" is-link value="清除缓存" @click="clearCache()" />
        <van-cell title="当前版本" value="v12.06" />
      </van-cell-group>
    </div>
    <div class="mt-[60px] w-full flex-center">
      <div class="w-[300px]">
        <van-button
          round block class="border-[#333] text-[#333] !text-[15px]" native-type="submit"
          @click="fetchUserLoginOut"
        >
          退出登录
        </van-button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

<route lang="yaml">
meta:
  layout: user
</route>
