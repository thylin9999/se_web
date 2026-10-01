<script setup lang="ts">
const props = defineProps<{
  /** 繁体中文原文（未进语言包时使用） */
  tw: string
}>()

const tc = useTc()
</script>

<template>
  {{ tc(tw) }}
</template>
