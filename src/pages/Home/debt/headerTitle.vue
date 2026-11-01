<script setup lang="ts">
import brandLogo from '~/assets/images/app/logo_text_white.png'

const router = useRouter()
const user = useUserStore()

function toMy() {
  if (userToken.getToken())
    router.push('/my')
  else
    router.push('/auth/login')
}
</script>

<template>
  <div class="home-header">
    <div class="home-header__brand">
      <img :src="brandLogo" class="home-header__logo" alt="永明金融" />
    </div>

    <div class="home-header__actions">
      <ApiLineSwitch class="home-header__line" />
      <template v-if="!userToken.getToken()">
        <div class="home-header__auth">
          <router-link to="/auth/login" class="home-header__auth-link">
            登錄
          </router-link>
          <span class="home-header__auth-split">|</span>
          <router-link to="/auth/register" class="home-header__auth-link">
            註冊
          </router-link>
        </div>
      </template>
      <div v-else class="home-header__avatar" @click="toMy">
        <UserAvatar size="sm" :src="user.userInfo.url_img" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-header {
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px 0;

  &__brand {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  &__logo {
    display: block;
    height: 34px;
    width: auto;
    max-width: 172px;
    object-fit: contain;
  }

  &__actions {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 8px;
  }

  &__auth {
    display: flex;
    align-items: center;
    height: 30px;
    padding: 0 12px;
    font-size: 12px;
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
  }

  &__auth-split {
    margin: 0 2px;
    opacity: 0.55;
  }

  &__auth-link {
    margin: 0 4px;
    color: #fff;
    text-decoration: none;
  }

  &__avatar {
    cursor: pointer;

    &:active {
      opacity: 0.82;
    }
  }
}

:deep(.home-header__line .switch-btn) {
  height: 30px;
  padding: 0 10px;
  color: #fff;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: none;
}

:deep(.home-header__line .switch-icon) {
  color: #FFC20E;
}
</style>
