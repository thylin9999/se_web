<script setup lang="ts">
import { showConfirmDialog, showSuccessToast } from 'vant'

const common = useCommonStore()
const router = useRouter()

function toPage(path: string) {
  router.push(path)
}
function clearCache() {
  showConfirmDialog({
    title: '親切なヒント',
    message: 'キャッシュをクリアしてもよろしいですか?？',
    className: 'app-dialog',
    confirmButtonText: 'もちろん',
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
    <NavBar title="設定" />
    <div class="“w-full">
      <van-cell-group>
        <van-cell title="言語設定" value="日本語" />
        <van-cell title="キャッシュの消去" is-link value="キャッシュの消去" @click="clearCache()" />
        <van-cell title="現行版" value="v12.06" />
      </van-cell-group>
    </div>
    <div class="mt-[60px] w-full flex-center">
      <div class="w-[300px]">
        <van-button
          round block class="border-[#333] text-[#333] !text-[15px]" native-type="submit"
          @click="fetchUserLoginOut"
        >
          サインアウト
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
