<script setup lang="ts">
const route = useRoute()
const fullHeight = ['/customer']
const isFull = ref(false)
watch(route, (newValue) => {
  isFull.value = fullHeight.includes(newValue.path)
})
</script>

<template>
  <main class="no-scroll h-full w-full bg-[#F3F4F6] text-base text-assist1">
    <div
      :class="isFull ? 'h-full w-full' : 'w-full pb-[70px]'"
      class="max-w-full overflow-x-hidden"
    >
      <RouterView />
    </div>
    <NavFooter />
  </main>
</template>
