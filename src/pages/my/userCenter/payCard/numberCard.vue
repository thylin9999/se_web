<script setup lang="ts">
import { showConfirmDialog } from 'vant'
import noBankCard from '~/assets/images/icons/wallet/empty.png'
import warn from '~/assets/images/icons/icon_user_warn.png'
import icon_number_card from '~/assets/images/icons/deposit/crypto.png'

const router = useRouter()
const user = useUserStore()
const common = useCommonStore()
const loading = ref(true)
const cardList = ref<any[]>([])
function toPage(path: string) {
  if (!user.userInfo.real_name) {
    showConfirmDialog({
      title: '溫馨提示',
      message: '您還未完善個人資料',
      className: 'app-dialog',
      confirmButtonText: '確定',
    }).then(() => {
      router.push('/my/userCenter/baseInfo')
    })
  }
  else if (!user.userInfo.trade_password) {
    showConfirmDialog({
      title: '溫馨提示',
      message: '您還未設置支付密碼',
      className: 'app-dialog',
      confirmButtonText: '確定',
    }).then(() => {
      router.push('/my/userCenter/tradePassword')
    })
  }
  else {
    router.push(path)
  }
}

async function fetchGetWallet() {
  loading.value = true
  const res = await getWallet()
  if (res.code === 200)
    cardList.value = res.data.items
  loading.value = false
}
onMounted(() => {
  fetchGetWallet()
})
</script>

<template>
  <div class="wallet-tab w-full pb-[30px]">
    <van-skeleton v-if="loading" title :row="3" />

    <div v-if="cardList.length === 0 && !loading" class="w-full flex-col-center pt-[40px]">
      <div class="w-full flex-col-center">
        <img :src="noBankCard" class="m-auto w-[42%]" alt="" />
        <p class="mt-[20px] text-assist7">
          暫無虛擬卡
        </p>
      </div>

      <div class="mt-[40px] w-full flex-center">
        <div class="w-[300px]">
          <van-button round block type="primary" native-type="submit" @click="toPage('/my/userCenter/payCard/number')">
            <div class="flex-center">
              <div i-carbon:add class="mr-[2px] text-lg"></div>
              <span>添加虛擬卡</span>
            </div>
          </van-button>
        </div>
      </div>
      <div class="mt-[20px] flex-center p-[10px]">
        <img :src="warn" class="mr-[6px] w-[20px]" alt="" />
        <p class="text-sm lh-[16px]">
          為了您的資金安全，成功贖回會自動鎖定，無法刪除和修改，如果需要修改或者刪除，請聯繫
          <a :href="common.config.kefu_link" target="_blank" rel="noopener noreferrer" class="text-[#003087]">在線客服</a>
        </p>
      </div>
    </div>
    <div v-else class="w-full pt-[20px]">
      <div
        v-for="(item, index) in cardList" :key="index"
        class="card-bg mb-[14px] min-h-[147px] w-full flex-start-center rounded-[15px] p-[20px]"
      >
        <div class="icon-wrap">
          <img :src="icon_number_card" class="h-[42px] w-[42px] rounded-[10px]" alt="" />
        </div>
        <div class="ml-[16px] break-all text-md text-white">
          <p class="mb-[14px] break-all">
            別名：{{ item.alias }}
          </p>
          <p class="mb-[14px] break-all">
            {{ item.style }}
          </p>
          <p>
            {{ item.wallet }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wallet-tab {
  min-height: 60vh;
  background: #F6F4EE;
}

.card-bg {
  width: 96%;
  margin: auto;
  background:
    radial-gradient(circle at 88% -20%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(135deg, #0047AB 0%, #003087 52%, #00256A 100%);
  box-shadow: 0 8px 18px rgba(0, 48, 135, 0.22);
}

.icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  flex-shrink: 0;
}
</style>
