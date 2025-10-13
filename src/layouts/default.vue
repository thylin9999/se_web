<script setup lang="ts">
const route = useRoute()
const fullHeight = ['/customer']
const isFull = ref(false)
watch(route, (newValue, oldValue) => {
  isFull.value = fullHeight.includes(newValue.path)
})
</script>

<template>
  <main class="no-scroll bg-linear1 h-full w-full bg-[#f6f6f6] text-base text-assist1">
    <div :class="isFull ? 'h-full w-full' : 'w-full pb-[70px]'" class="bg-[translate]">
      <RouterView />
    </div>
    <NavFooter />
  </main>
</template>
