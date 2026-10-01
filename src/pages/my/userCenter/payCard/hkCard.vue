<script setup lang="ts">
import { showConfirmDialog } from 'vant'
import noBankCard from '~/assets/images/icons/wallet/empty.png'
import warn from '~/assets/images/icons/icon_user_warn.png'
import icon_bank_card from '~/assets/images/icons/deposit/hk.png'

const { t } = useI18n()

const loading = ref(true)
const user = useUserStore()
const common = useCommonStore()
const cardList = ref<any[]>([])
const router = useRouter()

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
  else {
    router.push(path)
  }
}
async function fetchGetCard() {
  loading.value = true
  const res = await getCard()
  if (res.code === 200) {
    res.data.data.forEach((item) => {
      if (item.type == 2)
        cardList.value.push(item)
    })
  }
  loading.value = false
}
onMounted(() => {
  fetchGetCard()
})
</script>

<template>
  <div class="wallet-tab w-full pb-[30px]">
    <van-skeleton v-if="loading" title :row="3" />
    <div v-if="cardList.length === 0 && !loading" class="w-full flex-col-center pt-[40px]">
      <div class="w-full flex-col-center">
        <img :src="noBankCard" class="m-auto w-[42%]" alt="" />
        <p class="mt-[20px] text-assist7">
          {{ t('my.noHk') }}
        </p>
      </div>

      <div class="mt-[40px] w-full flex-center">
        <div class="w-[300px]">
          <van-button
            round block type="primary" class="!text-[15px]" native-type="submit"
            @click="toPage('/my/userCenter/payCard/hkBank')"
          >
            <div class="flex-center">
              <div i-carbon:add class="mr-[2px] text-lg"></div>
              <span>{{ t('my.addHk') }}</span>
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
        class="card-bg mb-[14px] min-h-[147px] w-full flex-start-center p-[20px]"
      >
        <div class="icon-wrap">
          <img :src="icon_bank_card" class="w-[42px] h-[42px] rounded-[10px]" alt="" />
        </div>
        <div class="ml-[16px] break-all text-md text-white">
          <p class="mb-[14px] break-all">
            {{ item.start_bank }}
          </p>
          <p class="mb-[14px] break-all">
            {{ item.card_number }}
          </p>
          <p>
            {{ t('my.cardHolder') }} {{ item.card_name }}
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
  border-radius: 15px;
  background: linear-gradient(135deg, #FFB066 0%, #FF7A1A 50%, #FF6600 100%);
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
