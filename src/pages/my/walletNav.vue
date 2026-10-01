<script setup lang="ts">
defineProps({
  noBg: {
    type: Boolean,
    default: false,
  },
})

const { t } = useI18n()
const router = useRouter()
const navList = computed(() => [
  { name: t('home.deposit'), path: '/my/deposit', icon: 'i-carbon:download' },
  { name: t('home.withdraw'), path: '/my/withdraw', icon: 'i-carbon:upload' },
  { name: t('nav.trade'), path: '/my/tradeRecord', icon: 'i-carbon:chart-bar' },
  { name: t('home.bill'), path: '/my/ledgerRecord', icon: 'i-carbon:wallet' },
])

function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="quick-nav w-full" :class="{ 'quick-nav--plain': noBg }">
    <div class="quick-nav__grid">
      <div
        v-for="(item, index) in navList"
        :key="index"
        class="quick-nav__item"
        @click="toPage(item.path)"
      >
        <div class="icon-circle">
          <div class="icon-inner">
            <div :class="item.icon" class="icon-glyph"></div>
          </div>
        </div>
        <span class="quick-nav__label">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.quick-nav {
  padding: 20px 16px 22px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 14px rgba(255, 102, 0, 0.06);

  &--plain {
    padding: 20px 10px 22px;
    border-radius: 0;
    box-shadow: none;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0 8px;
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
  }

  &__label {
    margin-top: 10px;
    font-size: 14px;
    line-height: 1.2;
    color: #333;
    white-space: nowrap;
  }
}

.icon-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 68px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 4px 14px rgba(255, 102, 0, 0.14);
}

.icon-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: linear-gradient(145deg, #FF8533 0%, #FF6600 100%);
}

.icon-glyph {
  font-size: 24px;
  color: #fff;
}
</style>
