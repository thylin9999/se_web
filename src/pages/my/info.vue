<script setup lang="ts">
import { showSuccessToast } from 'vant'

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
  <div class="profile-hero">
    <div class="profile-hero__top">
      <div class="profile-hero__user">
        <van-uploader :after-read="afterRead" disabled>
          <UserAvatar size="md" :src="user.userInfo.url_img" />
        </van-uploader>
        <div class="profile-hero__meta" @click="toPage('/my/userCenter')">
          <div class="profile-hero__name">
            <span>{{ user.userInfo.username }}</span>
            <div i-carbon:chevron-right></div>
          </div>
          <p>ID {{ user.userInfo.id }}</p>
        </div>
      </div>

      <div class="profile-hero__actions">
        <ApiLineSwitch class="profile-hero__line" />
        <button type="button" class="profile-hero__setting" @click="toPage('/my/setting')">
          <div i-carbon:settings></div>
        </button>
      </div>
    </div>

    <div class="profile-hero__copy">
      <p class="profile-hero__eyebrow">
        Account
      </p>
      <h2>您的財富，由您主導</h2>
    </div>

    <div class="asset-card">
      <div class="asset-card__main">
        <div>
          <p class="asset-card__label">
            帳戶餘額
          </p>
          <p class="asset-card__amount">
            <span>¥</span>
            {{ formatAmount(user.balance, 2) }}
          </p>
          <div class="asset-card__badge">
            <div i-carbon:chart-line-smooth></div>
            <span>7×24 T+0</span>
          </div>
        </div>
      </div>
      <div class="asset-card__stats">
        <div>
          <span>今日獲利</span>
          <strong>¥ {{ formatAmount(user.userInfo.profit, 2) }}</strong>
        </div>
        <div>
          <span>交易時間</span>
          <strong>全天候</strong>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.profile-hero {
  padding: 12px 16px 0;
}

.profile-hero__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.profile-hero__user {
  display: flex;
  min-width: 0;
  align-items: center;
  cursor: pointer;
}

.profile-hero__meta {
  margin-left: 12px;
  min-width: 0;

  p {
    margin: 6px 0 0;
    color: rgba(255, 255, 255, 0.72);
    font-size: 12px;
  }
}

.profile-hero__name {
  display: flex;
  align-items: center;
  gap: 2px;
  color: #fff;

  span {
    max-width: 150px;
    overflow: hidden;
    font-size: 18px;
    font-weight: 700;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  div {
    font-size: 16px;
    opacity: 0.8;
  }
}

.profile-hero__actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  padding-top: 4px;
}

.profile-hero__setting {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  cursor: pointer;

  div {
    font-size: 16px;
  }

  &:active {
    opacity: 0.82;
  }
}

.profile-hero__copy {
  padding: 18px 2px 14px;
  color: #fff;
}

.profile-hero__eyebrow {
  margin: 0;
  color: #FFC20E;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
}

.profile-hero__copy h2 {
  margin: 8px 0 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.5px;
}

.asset-card {
  position: relative;
  overflow: hidden;
  padding: 16px 16px 14px;
  border-radius: 16px;
  background:
    radial-gradient(circle at 88% -20%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(135deg, #0047AB 0%, #003087 52%, #00256A 100%);
  box-shadow: 0 10px 24px rgba(0, 48, 135, 0.22);

  &::before {
    content: '';
    position: absolute;
    top: -28%;
    right: -12%;
    width: 72%;
    height: 88%;
    pointer-events: none;
    background:
      radial-gradient(ellipse at 30% 40%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 65%),
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 80' fill='none'%3E%3Cpath d='M0 40 Q50 10 100 40 T200 40' stroke='rgba(255,255,255,0.14)' stroke-width='2'/%3E%3Cpath d='M0 55 Q50 25 100 55 T200 55' stroke='rgba(255,255,255,0.1)' stroke-width='2'/%3E%3Cpath d='M0 25 Q50 55 100 25 T200 25' stroke='rgba(255,255,255,0.08)' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / cover;
  }
}

.asset-card__main,
.asset-card__stats {
  position: relative;
  z-index: 1;
}

.asset-card__label {
  margin: 0;
  color: rgba(255, 255, 255, 0.92);
  font-size: 13px;
}

.asset-card__amount {
  margin: 8px 0 0;
  color: #fff;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.1;

  span {
    margin-right: 4px;
    font-size: 18px;
    font-weight: 600;
  }
}

.asset-card__badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 10px;
  padding: 3px 8px;
  color: #003087;
  font-size: 11px;
  background: #FFC20E;
  border-radius: 999px;
}

.asset-card__stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 14px;

  div {
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.18);
  }

  span {
    display: block;
    color: rgba(255, 255, 255, 0.85);
    font-size: 12px;
  }

  strong {
    display: block;
    margin-top: 6px;
    color: #fff;
    font-size: 15px;
    font-weight: 600;
  }
}

:deep(.profile-hero__line .switch-btn) {
  height: 30px;
  padding: 0 10px;
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: none;
}

:deep(.profile-hero__line .switch-icon) {
  color: #FFC20E;
}
</style>
