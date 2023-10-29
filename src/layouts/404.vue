<script setup lang="ts">
const router = useRouter()
</script>

<template>
  <main class="h-full w-full flex-col-center text-base text-assist1">
    <RouterView />
    <van-button type="primary" size="small" class="!mt-[20px]" @click="router.push('/')">
        ホームに戻る
    </van-button>
  </main>
</template>
