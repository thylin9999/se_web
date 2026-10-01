<script setup lang="ts">
const { t } = useI18n()
const user = useUserStore()
</script>

<template>
  <div class="balance-wrap">
    <div class="balance-card">
      <p class="balance-card__label">
        {{ t('my.accountBalanceYen') }}
      </p>
      <p class="balance-card__amount">
        {{ formatAmount(user.balance, 2) }}
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.balance-wrap {
  padding: 16px 16px 0;
}

.balance-card {
  position: relative;
  overflow: hidden;
  padding: 22px 20px;
  border-radius: 14px;
  background: linear-gradient(135deg, #FFB380 0%, #FF9955 48%, #FF8844 100%);
  box-shadow: 0 6px 18px rgba(255, 136, 68, 0.2);

  &::before,
  &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    pointer-events: none;
  }

  &::before {
    top: -20px;
    right: -10px;
    width: 90px;
    height: 90px;
  }

  &::after {
    bottom: -30px;
    left: -20px;
    width: 110px;
    height: 110px;
  }

  &__label {
    position: relative;
    z-index: 1;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.92);
  }

  &__amount {
    position: relative;
    z-index: 1;
    margin-top: 10px;
    font-size: 32px;
    font-weight: 700;
    line-height: 1;
    color: #fff;
  }
}
</style>
