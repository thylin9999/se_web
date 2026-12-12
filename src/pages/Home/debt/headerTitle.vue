<script setup lang="ts">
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
  <header class="sp-bar">
    <div class="sp-bar__brand">
      <span class="sp-mark" aria-hidden="true">永</span>
      <div>
        <p class="sp-bar__name">
          永豐銀行
        </p>
        <p class="sp-bar__en">
          Bank SinoPac
        </p>
      </div>
    </div>
    <div class="sp-bar__actions">
      <ApiLineSwitch />
      <template v-if="!userToken.getToken()">
        <router-link to="/auth/login" class="sp-bar__link">
          登錄
        </router-link>
        <router-link to="/auth/register" class="sp-bar__link sp-bar__link--ghost">
          開戶
        </router-link>
      </template>
      <div v-else class="sp-bar__avatar" @click="toMy">
        <UserAvatar size="sm" :src="user.userInfo.url_img" />
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.sp-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  max-width: 100%;
  padding: 14px 12px 18px;
  overflow: hidden;
  background: #D0121A;
  color: #fff;

  &__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  &__name {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    line-height: 1.1;
  }

  &__en {
    margin: 3px 0 0;
    font-size: 11px;
    letter-spacing: 0.4px;
    opacity: 0.85;
  }

  &__actions {
    display: flex;
    flex-shrink: 1;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    min-width: 0;
  }

  &__link {
    padding: 6px 8px;
    color: #D0121A;
    font-size: 12px;
    font-weight: 700;
    text-decoration: none;
    background: #fff;
    border-radius: 4px;

    &--ghost {
      color: #fff;
      background: transparent;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.7);
    }
  }

  &__avatar {
    cursor: pointer;
  }
}

.sp-mark {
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
</style>
