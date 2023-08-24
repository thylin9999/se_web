<script setup lang="ts">
import kefu from '~/assets/images/icons/icon_chat_kf.png'
import gradientStyle from '~/assets/images/app/init_page_bg.png'

const common = useCommonStore()
const config = computed(() => common.config)
const showChat = ref(true)
const gradientStyleItem = {
  url: gradientStyle,
}

function switchChat(show: boolean) {
  showChat.value = show
}
</script>

<template>
  <div class="h-full w-full test">
    <!-- <NavBar
      title="客服"
    /> -->

    <div class="relative h-full w-full">
      <div v-if="showChat" class="h-full w-full" style="height: 80%">
        <!-- <div text-3xl class="absolute right-[7px] top-[10px] z-[9px]" @click="switchChat(false)">
          <div i-carbon:close inline-block></div>
        </div> -->

        <iframe src="./test.html" frameborder="0" class="h-full w-full"></iframe>
      </div>
      <div v-else class="absolute bottom-[20px] right-[20px]" @click="switchChat(true)">
        <img :src="kefu" class="w-[75px]" alt="" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.relative {
  height: calc(100vh - 130px);
}

.test{
  //background: url('../../assets/images/app/init_page_bg.png') no-repeat;
  //background-size: cover;
  //background-position: center;
}
</style>
