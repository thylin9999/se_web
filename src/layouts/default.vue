<script setup lang="ts">
const route = useRoute()
const fullHeight = ['/customer', '/maintain']
const isFull = ref(false)
const hideFooter = computed(() => route.path === '/maintain')
watch(route, (newValue, _oldValue) => {
  isFull.value = fullHeight.includes(newValue.path)
}, { immediate: true })
</script>

<template>
  <main class="no-scroll bg-linear1 h-full w-full bg-[#F6F4EE] text-base text-assist1">
    <div :class="isFull ? 'h-full w-full' : 'w-full pb-[70px]'" class="bg-[translate]">
      <RouterView />
    </div>
    <NavFooter v-if="!hideFooter" />
  </main>
</template>
