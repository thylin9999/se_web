<script setup lang="ts">
const props = defineProps({
  title: String,
  rightText: String,
})
const router = useRouter()
function goBack() {
  router.back()
}
</script>

<template>
  <div class="w-full">
    <van-nav-bar
      :title="props.title"
      left-arrow
      fixed
      :right-text="rightText"
      style="background: transparent"
      @click-left="goBack"
    >
      <template #right>
        <slot></slot>
      </template>
    </van-nav-bar>
  </div>
</template>

<style scoped>

</style>
