<script setup lang="ts">
const route = useRoute()
const fullHeight = ['/customer']
const isFull = ref(false)
watch(route, (newValue, oldValue) => {
  isFull.value = fullHeight.includes(newValue.path)
})
</script>

<template>
  <main class="bg-linear1 w-full h-full text-base text-assist1 bg-[#FAFAFA]">
    <div :class="isFull ? 'h-full w-full' : 'w-full pb-[70px]'">
      <RouterView />
    </div>
    <NavFooter />
  </main>
</template>
