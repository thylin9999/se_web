<script setup lang="ts">
const router = useRouter()
const route = useRoute()

const isRegister = computed(() => route.path.includes('register'))

const headline = computed(() => (isRegister.value ? '開戶註冊' : '帳戶登入'))

const subline = computed(() =>
  isRegister.value
    ? '填寫資料開立帳戶，登入後即可使用各項服務'
    : '請使用您的帳號密碼登入永豐銀行服務',
)

function closePage() {
  router.back()
}
</script>

<template>
  <div class="auth-page">
    <header class="auth-hero">
      <div class="auth-hero__nav">
        <button type="button" class="auth-hero__back" aria-label="返回" @click="closePage">
          <span i-carbon:chevron-left class="text-[22px]"></span>
        </button>
        <ApiLineSwitch class="auth-line-switch" />
      </div>

      <div class="auth-hero__brand">
        <span class="auth-hero__mark" aria-hidden="true">永</span>
        <div class="auth-hero__copy">
          <p class="auth-hero__en">
            Bank SinoPac
          </p>
          <h1>永豐銀行</h1>
          <p class="auth-hero__mode">
            {{ headline }}
          </p>
          <p class="auth-hero__hint">
            {{ subline }}
          </p>
        </div>
      </div>
    </header>

    <div class="auth-sheet hide-scrollbar">
      <RouterView />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.auth-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #F3F4F6;
  font-size: 14px;
}

.auth-hero {
  flex: 0 0 auto;
  padding: 10px 16px 22px;
  color: #fff;
  background: #D0121A;

  &__nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 40px;
  }

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    color: #fff;
    background: transparent;
    border: none;
    cursor: pointer;
  }

  &__brand {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    margin-top: 8px;
  }

  &__mark {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    color: #D0121A;
    font-size: 22px;
    font-weight: 700;
    background: #fff;
    border-radius: 50%;
  }

  &__copy {
    min-width: 0;

    h1 {
      margin: 4px 0 0;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 1px;
      line-height: 1.2;
    }
  }

  &__en {
    margin: 0;
    font-size: 11px;
    letter-spacing: 1px;
    opacity: 0.85;
  }

  &__mode {
    margin: 8px 0 0;
    font-size: 15px;
    font-weight: 600;
  }

  &__hint {
    margin: 6px 0 0;
    font-size: 12px;
    line-height: 1.45;
    opacity: 0.88;
  }
}

.auth-sheet {
  position: relative;
  z-index: 3;
  flex: 1;
  padding: 20px 16px 28px;
  overflow: auto;
  background: #fff;
  border-top: 4px solid #1C1C1C;
}

.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

:deep(.auth-line-switch .switch-btn) {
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

:deep(.auth-line-switch .switch-icon) {
  color: #fff;
}

:deep(input::placeholder) {
  color: #c8c8c8;
}
</style>
