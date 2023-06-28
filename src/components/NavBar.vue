<script setup lang="ts">
const props = defineProps({
  title: String,
  rightText: String,
  rightIcon: String,
})
const emits = defineEmits(['clickRight'])
const router = useRouter()
function goBack() {
  router.back()
}

function clickRight() {
  emits('clickRight')
}
</script>

<template>
  <div class="w-full">
    <van-nav-bar :title="props.title" left-arrow fixed class="!text-[22px]" :right-text="rightText" @click-left="goBack">
      <template v-if="rightIcon" #right>
        <img class="w-[24px]" :src="`/src/assets/images/${props.rightIcon}.png`" alt="" @click="clickRight" />
      </template>
    </van-nav-bar>
  </div>
</template>

<style scoped></style>
