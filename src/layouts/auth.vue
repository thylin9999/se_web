<script setup lang="ts">
// 替换为设计稿中的 X 关闭按钮逻辑
const router = useRouter()
function closePage() {
  router.back() // 或者跳转到特定页面
}

// 如果背景那个巨大的 bc 是图片，可以这里引入
// import bg_watermark from '~/assets/images/auth/bg_watermark.png'
</script>

<template>
  <div class="relative h-screen w-full overflow-hidden bg-white text-base">

    <div class="absolute right-[-20px] top-[50px] z-0 select-none opacity-5">
      <span class="text-[200px] font-bold italic">bc</span>
    </div>

    <div class="relative z-10 flex flex-col h-full">
      <div class="h-[60px] w-full flex items-center px-[20px]">
        <div
          i-carbon:close
          class="text-[28px] text-[#333] cursor-pointer"
          @click="closePage"
        ></div>
      </div>

      <div class="px-[30px] pt-[20px]">
        <h1 class="text-[32px] font-bold text-[#333] leading-tight">
          您好，
        </h1>
        <h1 class="text-[32px] font-bold text-[#333] mt-2 leading-tight">
          欢迎来到交銀金融
        </h1>
        <p class="text-[14px] text-[#999] mt-4 tracking-wide">
          让您的资产实现最大价值
        </p>
      </div>

      <div class="flex-1 mt-[40px] px-[30px] hide-scrollbar overflow-auto">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
/* 保持你的隐藏滚动条样式 */
.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

/* 补充一个全局的输入框占位符样式（可选，如果你的 UnoCSS 没配置的话） */
:deep(input::placeholder) {
  color: #ccc;
}
</style>
