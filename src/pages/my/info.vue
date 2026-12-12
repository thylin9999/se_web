<script setup lang="ts">
import { showSuccessToast } from 'vant'
import setting from '~/assets/images/icons/icon_setting.png'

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
  <header class="sp-profile">
    <div class="sp-profile__brand">
      <span class="sp-profile__mark" aria-hidden="true">永</span>
      <div>
        <p class="sp-profile__bank">
          我的帳戶
        </p>
        <p class="sp-profile__en">
          Bank SinoPac
        </p>
      </div>
      <div class="sp-profile__tools">
        <ApiLineSwitch />
        <button type="button" class="sp-profile__setting" @click="toPage('/my/setting')">
          <img :src="setting" alt="設定" />
        </button>
      </div>
    </div>

    <button type="button" class="sp-profile__user" @click="toPage('/my/userCenter')">
      <van-uploader :after-read="afterRead" disabled>
        <UserAvatar size="md" :src="user.userInfo.url_img" />
      </van-uploader>
      <span class="sp-profile__user-text">
        <strong>{{ user.userInfo.username }}</strong>
        <em>ID {{ user.userInfo.id }}</em>
      </span>
      <i class="sp-profile__chev">›</i>
    </button>

    <div class="sp-profile__balance">
      <div>
        <p class="sp-profile__label">
          帳戶餘額（¥）
        </p>
        <p class="sp-profile__amount">
          {{ formatAmount(user.balance, 2) }}
        </p>
      </div>
      <div class="sp-profile__profit">
        <p class="sp-profile__label">
          今日獲利（¥）
        </p>
        <p class="sp-profile__amount sp-profile__amount--sm">
          {{ formatAmount(user.userInfo.profit, 2) }}
        </p>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.sp-profile {
  width: 100%;
  padding: 14px 16px 18px;
  color: #fff;
  background: #D0121A;

  &__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  &__mark {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: #D0121A;
    font-size: 18px;
    font-weight: 700;
    background: #fff;
    border-radius: 50%;
  }

  &__bank {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    line-height: 1.1;
  }

  &__en {
    margin: 3px 0 0;
    font-size: 11px;
    opacity: 0.85;
  }

  &__tools {
    display: flex;
    flex-shrink: 1;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    min-width: 0;
    margin-left: auto;
  }

  &__setting {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    background: rgba(255, 255, 255, 0.15);
    border: none;
    border-radius: 4px;
    cursor: pointer;

    img {
      display: block;
      width: 20px;
      height: 20px;
      filter: brightness(0) invert(1);
    }
  }

  &__user {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 12px;
    align-items: center;
    width: 100%;
    margin-top: 16px;
    padding: 12px 0 0;
    text-align: left;
    background: transparent;
    border: none;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    cursor: pointer;
    color: inherit;
  }

  &__user-text {
    min-width: 0;

    strong {
      display: block;
      overflow: hidden;
      font-size: 17px;
      font-weight: 700;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    em {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      font-style: normal;
      opacity: 0.85;
    }
  }

  &__chev {
    font-size: 22px;
    font-style: normal;
    opacity: 0.9;
  }

  &__balance {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-top: 16px;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
  }

  &__label {
    margin: 0;
    font-size: 12px;
    opacity: 0.9;
  }

  &__amount {
    margin: 6px 0 0;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.1;

    &--sm {
      font-size: 20px;
    }
  }

  &__profit {
    text-align: right;
  }

  :deep(.switch-btn) {
    max-width: 88px;
    padding: 0 8px;
    overflow: hidden;
    color: #fff;
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.35);
    box-shadow: none;
  }

  :deep(.switch-icon) {
    color: #fff !important;
  }
}
</style>
