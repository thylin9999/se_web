<script setup lang="ts">
const route = useRoute()
const isMyPayCard = route.name === 'my-userCenter-payCard'
</script>

<template>
  <main
    class="w-full text-base text-assist1" :class="{
      'pt-[46px]': !isMyPayCard,
    }"
  >
    <RouterView />
  </main>
</template>
