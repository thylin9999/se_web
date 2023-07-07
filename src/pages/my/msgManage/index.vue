<script lang="ts" setup>
import systemMsgs from './systemMsgs.vue'
import announcement from './announcement.vue'

const active = ref<string>('systemMsg')
</script>

<template>
  <div class="w-full">
    <NavBar title="消息管理" />
    <van-tabs
      v-model:active="active" color="#ff5500" shrink title-active-color="#333" title-inactive-color="#9F9F9F"
      line-width="24" line-height="6"
    >
      <van-tab name="systemMsg" title="系统消息">
        <systemMsgs />
      </van-tab>
      <van-tab name="announcement" title="网站公告">
        <announcement />
      </van-tab>
    </van-tabs>
  </div>
</template>

<style lang="scss" scoped></style>

<route lang="yaml">
meta:
  layout: user
  </route>
