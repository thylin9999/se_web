<script setup lang="ts">
const { t } = useI18n()
const user = useUserStore()
</script>

<template>
  <div
    class="w-full"
  >
    <NavBar
      :title="t('my.userCenter')"
    />
    <div class="“w-full">
      <van-cell-group>
        <van-cell :title="t('my.account')" :value="user.userInfo.username" />
        <van-cell :title="t('my.realName')" :value="user.userInfo.real_name" />
        <van-cell :title="t('my.baseInfo')" is-link to="/my/userCenter/baseInfo" />
        <van-cell :title="t('my.loginPwdManage')" is-link to="/my/userCenter/loginPassword" />
        <van-cell :title="t('my.personalWallet')" is-link to="/my/userCenter/payCard" />
        <van-cell :title="t('my.tradePwdManage')" is-link to="/my/userCenter/tradePassword" />
      </van-cell-group>
    </div>
  </div>
</template>

<style scoped>

</style>

<route lang="yaml">
meta:
  layout: user
</route>
