<script setup lang="ts">
const { t } = useI18n()
const router = useRouter()
</script>

<template>
  <main class="h-full w-full flex-col-center text-base text-assist1">
    <RouterView />
    <van-button type="primary" size="small" class="!mt-[20px]" @click="router.push('/')">
      {{ t('common.backHome') }}
    </van-button>
  </main>
</template>
