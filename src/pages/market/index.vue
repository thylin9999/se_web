<script setup lang="ts">
import lineChart from './lineChart.vue'
import dynaticTable from './dynaticTable.vue'

const { t } = useI18n()
</script>

<template>
  <div class="market-page w-full pt-[55px]">
    <NavBar :title="t('market.title')" />

    <div class="market-body">
      <section class="market-card">
        <div class="section-head">
          <span class="section-dot"></span>
          <span class="section-title">{{ t('market.chart') }}</span>
        </div>
        <lineChart />
      </section>

      <section class="market-card market-card--table">
        <div class="section-head">
          <span class="section-dot"></span>
          <span class="section-title">{{ t('market.dynamic') }}</span>
        </div>
        <dynaticTable />
      </section>
    </div>
  </div>
</template>

<style scoped lang="scss">
.market-page {
  min-height: 100%;
  background: #FFF7F0;
}

.market-body {
  padding: 12px 16px 24px;
}

.market-card {
  margin-bottom: 14px;
  padding: 16px 14px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(255, 102, 0, 0.06);

  &--table {
    padding-bottom: 10px;
  }
}

.section-head {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.section-dot {
  width: 4px;
  height: 14px;
  margin-right: 8px;
  border-radius: 2px;
  background: linear-gradient(180deg, #FFB380 0%, #FF6600 100%);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

:deep() {
  .van-nav-bar .van-icon {
    color: #FF6600 !important;
  }

  .van-nav-bar__title {
    color: #222;
    font-weight: 600;
  }
}
</style>
