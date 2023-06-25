<script setup lang="ts">
import lineChart from './lineChart.vue'
import dynaticTable from './dynaticTable.vue'
</script>

<template>
  <div class="w-full pt-[55px]">
    <NavBar title="行情" />
    <div class="w-full">
      <div class="mb-[15px] bg-white pl-[10px] pr-[10px]">
        <span class="dot pl-[15px] text-[16px] font-400 line-height-[40px] text-[#140F26]">市场趋势</span>
        <lineChart />
      </div>
      <div class="w-full bg-white pl-[10px] pr-[10px]">
        <span class="dot pl-[15px] text-[16px] font-400 line-height-[40px] text-[#140F26]">市场动态</span>
        <dynaticTable />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
