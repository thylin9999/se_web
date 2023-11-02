<script setup lang="ts">
const router = useRouter()
function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="mt-[60px] w-full flex-center">
    <div class="detail-btn" @click="toPage('/trade')">
      詳細を確認する
    </div>
  </div>
</template>

<style scoped>
.detail-btn {
    background-image: linear-gradient(0,#b5e0d6 0%,#ffffff 100%);
    border: 0.53333vw solid #fff;
    box-shadow: 1.06667vw 1.06667vw #b5e0d6, inset 0 0 0.16rem 0.08rem #ffffff80;
    border-radius: 4.8vw;
    width: 37.33333vw;
    height: 9.6vw;
    text-align: center;
    line-height: 9.6vw;
    font-size: 3.73333vw;
    font-weight: 600;
    color: #269e89;
}
</style>
