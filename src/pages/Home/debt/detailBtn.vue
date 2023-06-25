<script setup lang="ts">
const router = useRouter()
function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="mt-[60px] w-full flex-center">
    <div class="detail-btn" @click="toPage('/trade')">
      <!-- 查看詳情 -->
    </div>
  </div>
</template>

<style scoped>
.detail-btn {
  border-radius: 18px;
  width: 135px;
  height: 36px;
  text-align: center;
  line-height: 36px;
  font-size: 14px;
  font-weight: 600;
  color: #269E89;
  background-image: url('../../../assets/images/home/detail_btn.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>
