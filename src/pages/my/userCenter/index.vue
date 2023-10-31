<script setup lang="ts">
const user = useUserStore()
</script>

<template>
  <div class="w-full">
    <NavBar title="個人センター"/>
    <div class="w-full">
      <van-cell-group>
        <van-cell title="アカウント" :value="user.userInfo.username"/>
        <van-cell title="実際の名前" :value="user.userInfo.real_name"/>
        <van-cell title="基本情報" is-link to="/my/userCenter/baseInfo"/>
        <van-cell title="ログインパスワード管理" is-link to="/my/userCenter/loginPassword"/>
        <van-cell title="ウォレット管理" is-link to="/my/userCenter/payCard"/>
        <van-cell title="取引パスワード管理" is-link to="/my/userCenter/tradePassword"/>
      </van-cell-group>
    </div>
  </div>
</template>

<style scoped></style>

<route lang="yaml">
meta:
layout: user
</route>
