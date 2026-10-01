<script setup lang="ts">
import { showSuccessToast } from 'vant'
import walletNav from './walletNav.vue'
import setting from '~/assets/images/icons/icon_setting.png'

const { t } = useI18n()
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
  <div class="profile-header w-full px-[16px] pt-[12px]">
    <div class="flex items-start justify-between">
      <div class="min-w-0 flex items-center">
        <van-uploader :after-read="afterRead" disabled>
          <UserAvatar size="md" :src="user.userInfo.url_img" />
        </van-uploader>
        <div class="ml-[12px] min-w-0" @click="toPage('/my/userCenter')">
          <div class="flex items-center">
            <span class="max-w-[160px] text-nowrap-ellipsis text-[18px] font-600 text-[#222]">{{ user.userInfo.username }}</span>
            <div i-carbon:chevron-right class="ml-[2px] text-[16px] text-[#999]"></div>
          </div>
          <span class="mt-[6px] block text-[13px] text-[#999]">ID:{{ user.userInfo.id }}</span>
        </div>
      </div>
      <div class="flex items-center gap-[10px] pt-[6px]">
        <ApiLineSwitch />
        <img :src="setting" class="w-[22px]" alt="" @click="toPage('/my/setting')" />
      </div>
    </div>
  </div>

  <div class="asset-panel mx-[16px] mt-[14px]">
    <div class="asset-card">
      <div class="asset-card__content">
        <p class="text-[13px] text-white/90">
          {{ t('my.accountBalance') }}
        </p>
        <p class="mt-[8px] text-[30px] font-700 leading-none text-white">
          {{ formatAmount(user.balance, 2) }}
        </p>
        <p class="mt-[16px] text-[13px] text-white/90">
          {{ t('my.todayProfit') }}
        </p>
        <p class="mt-[6px] text-[22px] font-600 leading-none text-white">
          {{ formatAmount(user.userInfo.profit, 2) }}
        </p>
      </div>
    </div>
    <walletNav no-bg />
  </div>
</template>

<style scoped lang="scss">
.profile-header {
  background: #fff;
  border-radius: 0 0 18px 18px;
  padding-bottom: 14px;
}

.asset-panel {
  overflow: hidden;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(255, 102, 0, 0.1);
}

.asset-card {
  position: relative;
  padding: 18px 16px 20px;
  overflow: hidden;
  background: linear-gradient(135deg, #FF8A3D 0%, #FF6600 48%, #F55A00 100%);

  &::before {
    content: '';
    position: absolute;
    top: -30%;
    right: -15%;
    width: 70%;
    height: 90%;
    background:
      radial-gradient(ellipse at 30% 40%, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 65%),
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 80' fill='none'%3E%3Cpath d='M0 40 Q50 10 100 40 T200 40' stroke='rgba(255,255,255,0.15)' stroke-width='2'/%3E%3Cpath d='M0 55 Q50 25 100 55 T200 55' stroke='rgba(255,255,255,0.1)' stroke-width='2'/%3E%3Cpath d='M0 25 Q50 55 100 25 T200 25' stroke='rgba(255,255,255,0.08)' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / cover;
    pointer-events: none;
  }

  &__content {
    position: relative;
    z-index: 1;
  }
}
</style>
