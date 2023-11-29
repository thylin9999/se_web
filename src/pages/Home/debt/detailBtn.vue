<script setup lang="ts">
import detailBtn from '~/assets/images/home/detail_btn.png'
import detailZs from '~/assets/images/home/detail_zs.png'

const router = useRouter()
function toPage(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="position-relative mt-[10px] w-full flex-start-center" @click="toPage('/market')">
    <img :src="detailBtn" class="left-icon position-absolute h-[83px] w-[83px]" alt="" />
    <div class="right ml-[55px] mr-[20px] mt-[20px] flex-between-center pb-[8px] pl-[35px] pt-[8px]">
      <div class="detail-btn flex-col-center-start text-[#331313]">
        <span class="text-md font-bold">最新行情</span>
        <span class="mt-[10px] text-base">最新行情，查看详情来看看吧！</span>
      </div>
      <img :src="detailZs" class="mr-[10px] h-[45px] w-[45px]" alt="" />
    </div>
  </div>
</template>

<style scoped>
.left-icon{
  left: 5px;
  top: 0;
}
  .right {
    flex: 1;
    background-image: linear-gradient(90deg, #FFEBEB 0%, #FECCCC 100%);
    border: 1px solid #FFCCCC;
    box-shadow: inset 0 2px 0 0 #FFFFFF;
    border-radius: 10px;
  }
</style>
