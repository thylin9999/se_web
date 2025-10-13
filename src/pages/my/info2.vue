<script setup lang="ts">
import { showSuccessToast } from 'vant'

// import walletNav from './walletNav.vue'

// import edit from '~/assets/images/icons/icon_edit.png'

// const infoBg = 'to right, #ff5947 5%, #ff5f43 57%,#ff8c3e 100%'

const { fetchGlobalUserInfo } = useGlobalData()
const user = useUserStore()
const router = useRouter()

function toPage(path: string) {
  router.push(path)
}

async function afterRead(file: any) {
  const formData = new FormData()
  formData.append('avatar', file.file)
  const res = await uploadAvatar(formData)
  if (res.data.code === 200) {
    showSuccessToast(res.data.msg)
    fetchGlobalUserInfo()
  }
}
</script>

<template>
  <div class="w-full px-[10px] py-[10px]">
    <div class="rounded-2 bg-white p-[10px]">
      <div>
        <div class="m-auto my-[10px] w-[100%] flex-col">
          <div class="info-top flex flex-center flex-col">
            <div class="w-[100%] flex flex-col justify-evenly">
              <span class="text-[16px] font-bold text-[#000]">持倉賬戶</span>
              <span class="py-[10px] text-[16px] text-[#C7162E]">{{ formatAmount(user.balance, 2) }}</span>
            </div>
            <div class="relative w-[100%] flex items-center justify-start">
              <span class="pr-[15px] text-[#989898]">今日獲利:</span>
              <span class="text-[16px] text-[#989898]">{{ formatAmount(user.userInfo.profit, 2) }}</span>
              <img class="absolute" src="" alt="" />
            </div>
          </div>

          <div class="card relative">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.flex-between-center {
  justify-content: flex-end;
}

.header-bg {
  background-image: url("../../assets/images/home/top_bg.png");
  background-size: 100% 70%;
  position: relative;
  background-repeat: no-repeat;
}
</style>
