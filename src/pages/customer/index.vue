<script setup lang="ts">
import kefu from '~/assets/images/icons/icon_chat_kf.png'

const common = useCommonStore()
const config = computed(() => common.config)
const showChat = ref(true)

function switchChat(show: boolean) {
  showChat.value = show
}
</script>

<template>
  <div class="page h-full w-full">
    <!-- <NavBar
      title="客服"
    /> -->

    <div class="relative h-full w-full">
      <div v-if="showChat" class="h-full w-full">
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
.page{
  background-image: url('../../assets//images/user/img_bg_custom.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  height: calc(100vh - 60px);
}
.relative {
  height: calc(100vh - 100px);
  background: radial-gradient(rgba(0, 255, 0, 0), rgba(41, 197, 151, .2), rgba(0, 255, 0, 0));
}
</style>
