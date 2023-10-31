<script lang="ts" setup>
import systemMsgs from './systemMsgs.vue'
import announcement from './announcement.vue'

const active = ref<string>('systemMsg')
</script>

<template>
  <div class="w-full">
    <NavBar title="メッセージ管理" />
    <van-tabs
      v-model:active="active" color="#ff5500" shrink title-active-color="#333" title-inactive-color="#9F9F9F"
      line-width="24" line-height="6"
    >
      <van-tab name="systemMsg" title="システムインフォメーション">
        <systemMsgs />
      </van-tab>
      <van-tab name="announcement" title="ウェブサイトでのお知らせ">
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
