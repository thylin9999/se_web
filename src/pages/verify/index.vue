<script setup lang="ts">
import Verify from '~/components/Verify.vue'
</script>

<template>
  <div class="verify">
    <header class="verify__bar">
      <span class="verify__mark">永</span>
      <span class="verify__title">永豐銀行</span>
    </header>
    <div class="verify__body">
      <Verify />
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>

<route lang="yaml">
meta:
  layout: verify
</route>
