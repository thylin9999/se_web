<script setup lang="ts">
import lineChart from './lineChart.vue'
import dynaticTable from './dynaticTable.vue'
</script>

<template>
  <div class="market-page w-full pt-[55px]">
    <NavBar title="走勢" />

    <div class="market-body">
      <section class="market-card">
        <div class="section-head">
          <span class="section-dot"></span>
          <span class="section-title">市場走勢</span>
        </div>
        <lineChart />
      </section>

      <section class="market-card market-card--table">
        <div class="section-head">
          <span class="section-dot"></span>
          <span class="section-title">市場動態</span>
        </div>
        <dynaticTable />
      </section>
    </div>
  </div>
</template>

<style scoped lang="scss">
.market-page {
  min-height: 100%;
  background: #F3F4F6;
}

.market-body {
  padding: 12px 16px 24px;
}

.market-card {
  margin-bottom: 14px;
  padding: 16px 14px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(208, 18, 26, 0.06);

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
  background: linear-gradient(180deg, #C9CDD4 0%, #D0121A 100%);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}
</style>
