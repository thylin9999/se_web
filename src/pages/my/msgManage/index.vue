<script lang="ts" setup>
const active = ref<string>('systemMsg')
</script>

<template>
  <div class="w-full">
    <NavBar title="消息管理" />
    <van-tabs
      v-model:active="active" color="#ff5500" shrink title-active-color="#333" title-inactive-color="#9F9F9F"
      line-width="24" line-height="6"
    >
      <van-tab name="systemMsg" title="系統消息">
        <NotData />
      </van-tab>
      <van-tab name="announcement" title="網站公告">
        <NotData />
      </van-tab>
    </van-tabs>
  </div>
</template>

<style lang="scss" scoped></style>

<route lang="yaml">
meta:
  layout: user
  </route>
