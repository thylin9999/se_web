<script setup lang="ts">
import Verify from '~/components/Verify.vue'
</script>

<template>
  <div class="verify-page">
    <Verify />
  </div>
</template>

<style scoped lang="scss">
.verify-page {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 100vh;
  background: #fff;
}
</style>

<route lang="yaml">
meta:
  layout: verify
</route>
