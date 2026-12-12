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
      class="sp-nav-bar"
      :title="props.title"
      left-arrow
      fixed
      :right-text="rightText"
      @click-left="goBack"
    >
      <template #right>
        <slot></slot>
      </template>
    </van-nav-bar>
  </div>
</template>

<style scoped lang="scss">
:deep(.van-nav-bar.sp-nav-bar) {
  background: #D0121A !important;

  .van-nav-bar__content {
    background: #D0121A !important;
  }

  .van-nav-bar__title,
  .van-nav-bar__text,
  .van-icon {
    color: #fff !important;
  }

  &::after {
    border: none;
  }
}
</style>
