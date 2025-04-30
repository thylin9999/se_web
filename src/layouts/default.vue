<script setup lang="ts">
const route = useRoute()
const fullHeight = ['/customer']
const isFull = ref(false)
watch(route, (newValue, oldValue) => {
  isFull.value = fullHeight.includes(newValue.path)
})
</script>

<template>
  <main class="bg-linear1 h-full w-full bg-[#FAFAFA] text-base text-assist1">
    <div :class="isFull ? 'h-full w-full' : 'w-full pb-[70px]'" class="h-full bg-[#F2F3F9] main-gra-bg">
      <RouterView />
    </div>
    <NavFooter />
  </main>
</template>

<style scoped>
.main-gra-bg{
  background: linear-gradient(to bottom,#E6EFFF 0,#FFFFFF 30%,#FFFFFF 100%);
}
</style>
