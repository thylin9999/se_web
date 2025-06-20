<script setup lang="ts">
import icon_dq from '~/assets/images/icons/icon_dq.png'
import icon_yhk from '~/assets/images/icons/icon_yhk.png'
import ljcr from '~/assets/images/icons/icon_ljcr.png'

const notice = ref('')

async function fetchGetNotice() {
  const res = await getNotice()
  if (res.code === 200)
    notice.value = res.data?.data?.map((item: any, index: number) => `${index + 1}.${item.content}  `)?.join('')
}

onMounted(() => {
  fetchGetNotice()
})
</script>

<template>
  <div class="flex">
    <div class="notice w-[60%] rounded-[0px] bg-[#FFE5EE] text-[#CE0058]">
      <div class="pl-[16px] pt-[10px]">
        最新公告
      </div>
      <van-notice-bar
        class="w-[100%]"
        :text="notice"
      />
    </div>
    <div class="w-[40%] flex items-center justify-between bg-[#FFE5EE] px-[10px]">
      <div class="flex flex-col items-center justify-center">
        <img class="w-[30px]" :src="icon_dq" alt="" />
        <p class="text-center text-[11px]">
          定期
        </p>
      </div>
      <div class="flex flex-col items-center justify-center">
        <img class="w-[30px]" :src="icon_yhk" alt="" />
        <p class="text-center text-[11px]">
          钱包管理
        </p>
      </div>
      <div class="flex flex-col items-center justify-center">
        <img class="w-[30px]" :src="ljcr" alt="" />
        <p class="text-center text-[11px]">
          存入
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.notice {
  //color: #CE0058!important;
  overflow: hidden;
  //background-image: linear-gradient(to right, #FF791F 0%, #F3C8AA 100%);
}

:deep(.van-icon__image) {
  width: 15px;
  height: 15px;
  margin-right: 6px;
}

:deep(.van-notice-bar) {
  color: #CE0058;
  font-size: 12px;
  height: 30px;
  background-color: rgba(250, 250, 250, 0);
  //border: 1px solid #fafafa;
}
</style>
