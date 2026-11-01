<script setup lang="ts">
const route = useRoute()
const fullHeight = ['/customer']
const isFull = ref(false)
watch(route, (newValue, _oldValue) => {
  isFull.value = fullHeight.includes(newValue.path)
})
</script>

<template>
  <main class="no-scroll bg-linear1 h-full w-full bg-[#F6F4EE] text-base text-assist1">
    <div :class="isFull ? 'h-full w-full' : 'w-full pb-[70px]'" class="bg-[translate]">
      <RouterView />
    </div>
    <NavFooter />
  </main>
</template>
