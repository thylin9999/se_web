<script setup lang="ts">
const user = useUserStore()
</script>

<template>
  <div class="center-page">
    <NavBar title="個人中心" />
    <div class="center-sheet">
      <van-cell-group class="center-group" inset>
        <van-cell title="賬號" :value="user.userInfo.username" />
        <van-cell title="真實姓名" :value="user.userInfo.real_name" />
        <van-cell title="基本資料" is-link to="/my/userCenter/baseInfo" />
        <van-cell title="登錄密碼管理" is-link to="/my/userCenter/loginPassword" />
        <van-cell title="個人錢包" is-link to="/my/userCenter/payCard" />
        <van-cell title="支付密碼管理" is-link to="/my/userCenter/tradePassword" />
      </van-cell-group>
    </div>
  </div>
</template>

<style scoped lang="scss">
.center-page {
  min-height: 100%;
  background: #F6F4EE;
}

.center-sheet {
  padding: 16px 8px 0;
}

.center-group {
  overflow: hidden;
  border-radius: 16px;
}

:deep(.van-nav-bar .van-icon) {
  color: #003087 !important;
}

:deep(.van-nav-bar__title) {
  color: #222;
  font-weight: 600;
}

:deep(.van-cell__value) {
  color: #003087;
}
</style>

<route lang="yaml">
meta:
  layout: user
</route>
