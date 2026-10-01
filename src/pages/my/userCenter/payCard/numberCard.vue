<script setup lang="ts">
import { showConfirmDialog } from 'vant'
import noBankCard from '~/assets/images/icons/wallet/empty.png'
import warn from '~/assets/images/icons/icon_user_warn.png'
import icon_number_card from '~/assets/images/icons/deposit/crypto.png'

const { t } = useI18n()

const router = useRouter()
const user = useUserStore()
const common = useCommonStore()
const loading = ref(true)
const cardList = ref<any[]>([])
function toPage(path: string) {
  if (!user.userInfo.real_name) {
    showConfirmDialog({
      title: t('common.tip'),
      message: t('common.profileIncomplete'),
      className: 'app-dialog',
      confirmButtonText: t('common.confirm'),
    }).then(() => {
      router.push('/my/userCenter/baseInfo')
    })
  }
  else if (!user.userInfo.trade_password) {
    showConfirmDialog({
      title: t('common.tip'),
      message: t('my.tradePwdUnset'),
      className: 'app-dialog',
      confirmButtonText: t('common.confirm'),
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
          {{ t('my.noVirtual') }}
        </p>
      </div>

      <div class="mt-[40px] w-full flex-center">
        <div class="w-[300px]">
          <van-button round block type="primary" native-type="submit" @click="toPage('/my/userCenter/payCard/number')">
            <div class="flex-center">
              <div i-carbon:add class="mr-[2px] text-lg"></div>
              <span>{{ t('my.addVirtual') }}</span>
            </div>
          </van-button>
        </div>
      </div>
      <div class="mt-[20px] flex-center p-[10px]">
        <img :src="warn" class="mr-[6px] w-[20px]" alt="" />
        <p class="text-sm lh-[16px]">
          {{ t('my.walletLockHint') }}
          <a :href="common.config.kefu_link" target="_blank" rel="noopener noreferrer" class="text-[#FF6600]">{{ t('common.onlineService') }}</a>
        </p>
      </div>
    </div>
    <div v-else class="w-full pt-[20px]">
      <div
        v-for="(item, index) in cardList" :key="index"
        class="card-bg mb-[14px] min-h-[147px] w-full flex-start-center rounded-[15px] p-[20px]"
      >
        <div class="icon-wrap">
          <img :src="icon_number_card" class="w-[42px] h-[42px] rounded-[10px]" alt="" />
        </div>
        <div class="ml-[16px] break-all text-md text-white">
          <p class="mb-[14px] break-all">
            {{ t('my.aliasPrefix') }}{{ item.alias }}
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
  background: #FFF7F0;
}

.card-bg {
  width: 96%;
  margin: auto;
  background: linear-gradient(135deg, #FF9A4D 0%, #FF6600 55%, #E85A00 100%);
  box-shadow: 0 8px 18px rgba(255, 102, 0, 0.22);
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
