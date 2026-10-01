<script setup lang="ts">
import brandLogo from '~/assets/images/app/logo_notext.png'

const { t } = useI18n()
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
      <img :src="brandLogo" class="home-header__logo" :alt="t('home.brandAlt')" />
      <div class="home-header__text">
        <p class="home-header__title">
          {{ t('home.brandTitle') }}
        </p>
        <p class="home-header__subtitle">
          {{ t('home.brandSubtitle') }}
        </p>
      </div>
    </div>

    <div class="home-header__actions">
      <ApiLineSwitch />
      <template v-if="!userToken.getToken()">
        <div class="home-header__auth">
          <router-link to="/auth/login" class="home-header__auth-link">
            {{ t('common.login') }}
          </router-link>
          <span>/</span>
          <router-link to="/auth/register" class="home-header__auth-link">
            {{ t('common.register') }}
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
  padding: 14px 15px 6px;

  &__brand {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  &__logo {
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    object-fit: contain;
  }

  &__text {
    min-width: 0;
    margin-left: 8px;
  }

  &__title {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.2;
    color: #222;
  }

  &__subtitle {
    margin-top: 4px;
    font-size: 10px;
    line-height: 1.2;
    color: #999;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
    padding: 0 10px;
    font-size: 12px;
    line-height: 30px;
    color: #fff;
    background: #ff6600;
    border-radius: 999px;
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
</style>
