<script setup lang="ts">
import lineChart from './lineChart.vue'
import dynaticTable from './dynaticTable.vue'
</script>

<template>
  <div class="market-page">
    <div class="market-hero">
      <NavBar title="市場走勢" />
      <div class="market-hero__copy">
        <p>Markets</p>
        <h2>市場走勢</h2>
        <span>實時觀察 · 輔助決策</span>
      </div>
    </div>

    <div class="market-sheet">
      <section class="market-card">
        <p>Chart</p>
        <h3>指數走勢</h3>
        <lineChart />
      </section>

      <section class="market-card">
        <p>Activity</p>
        <h3>市場動態</h3>
        <dynaticTable />
      </section>
    </div>
  </div>
</template>

<style scoped lang="scss">
.market-page {
  min-height: 100%;
  padding-bottom: 20px;
  background: #F6F4EE;
}

.market-hero {
  padding: 46px 0 22px;
  background:
    radial-gradient(circle at 88% -10%, rgba(255, 194, 14, 0.28), transparent 42%),
    linear-gradient(165deg, #003087 0%, #0047AB 52%, #00256A 100%);
}

.market-hero__copy {
  padding: 10px 18px 4px;
  color: #fff;

  p {
    margin: 0;
    color: #FFC20E;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
  }

  h2 {
    margin: 8px 0 0;
    font-size: 22px;
    font-weight: 700;
  }

  span {
    display: block;
    margin-top: 8px;
    color: rgba(255, 255, 255, 0.78);
    font-size: 12px;
  }
}

.market-sheet {
  padding: 16px;
}

.market-card {
  margin-bottom: 12px;
  padding: 16px 14px 12px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 48, 135, 0.05);

  p {
    margin: 0;
    color: #E0A800;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.2px;
    text-transform: uppercase;
  }

  h3 {
    margin: 4px 0 12px;
    color: #003087;
    font-size: 16px;
    font-weight: 700;
  }
}

:deep(.van-nav-bar) {
  background: transparent;
}

:deep(.van-hairline--bottom::after) {
  display: none;
}

:deep(.van-nav-bar .van-icon) {
  color: #fff !important;
}

:deep(.van-nav-bar__title) {
  color: #fff;
  font-weight: 600;
}
</style>
