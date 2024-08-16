<script setup lang="ts">
import authKf from '~/assets/images/icons/icon_auth_kf.png'
import logoAuth from '~/assets/images/auth/logo_auth.png'

// import headerBg from '~/assets/images/trade/header_bg.png'
// const bg = "background: linear-gradient(to bottom,#46D200 100%,#0473EA 100%);"
const common = useCommonStore()
const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="h-full w-full text-base text-dzPrimary">
    <div class="bg-main min-h-full w-full overflow-auto">
      <div class="box w-full bg-[#008945] pt-[0px]">
        <div class="bg-header-w">
          <div
            class="left-0 right-0 top-0 z-[9] h-[50px] w-full flex-between-center pl-[6px] pr-[10px] text-white"
          >
            <div class="flex-center" @click="goHome">
              <div i-carbon:chevron-left class="text-xl font-500"></div>
              <div class="text-md text-[#fff]">
                返回首頁
              </div>
            </div>
            <div class="flex-center">
              <img :src="authKf" class="mr-[4px] w-[28px]" alt="" />
              <a
                :href="common.config.kefu_link"
                target="_blank"
                rel="noopener noreferrer"
                class="text-sm text-[#fff]"
              >聯繫客服</a>
            </div>
          </div>
          <div class="top-img h-[80px] flex bg-[#fff]">
            <img :src="logoAuth" class="img-logo w-[141px]" alt="" />
          </div>
        </div>

        <div class="box-form">
          <div class="w-full bg-white">
            <RouterView class="mt-[-40px]" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bg-main {
  background-image: linear-gradient(180deg, #fff 0%, #fff 100%);
}
.img-logo{
  display: block;
  margin: auto;
}
.top-img{
  margin: 30px auto 30px;
  width: 242px;
  border-radius: 8px 8px 0 0;
  .p1{
    text-align: center;
    color: #fff;
    font-size: 22px;
    line-height: 25px;
    font-family: cursive;
  }

  .p2{
    text-align: center;
    color: #fff;
    font-size: 18px;
    line-height: 0;
    font-family: cursive;
  }
}

.box{
    background-size: 100% 210px;
    background-repeat: no-repeat;
}
</style>
