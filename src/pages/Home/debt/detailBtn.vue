<script setup lang="ts">
import icon_dq from '~/assets/images/icons/icon_dq.png'
import icon_yhk from '~/assets/images/icons/icon_yhk.png'
import ljcr from '~/assets/images/icons/icon_ljcr.png'
import laba from '~/assets/images/icons/laba.png'

const { t } = useI18n()
const router = useRouter()
const notice = ref('')
const navList = computed(() => [
  {
    name: t('nav.deposit'),
    path: '/deposit',
    icon: icon_dq,
  },
  {
    name: t('home.walletManage'),
    path: '/my/userCenter/payCard',
    icon: icon_yhk,
  },
  {
    name: t('home.in'),
    path: '/my/deposit',
    icon: ljcr,
  },
])
async function fetchGetNotice() {
  const res = await getNotice()
  if (res.code === 200)
    notice.value = res.data?.data?.map((item: any, index: number) => `${index + 1}.${item.content}  `)?.join('')
}

function toPage(path: string) {
  router.push(path)
}

onMounted(() => {
  fetchGetNotice()
})
</script>

<template>
  <div class="com-shadow z-1000 m-auto my-[10px] w-[90%] flex items-center rounded-2 px-[10px] py-[4px]">
<!--    <img class="h-[20px]" :src="laba" alt="" />-->
<!--    <div class="notice w-[100%] rounded-[0px] text-[#333]">-->
<!--      <van-notice-bar-->
<!--        class="w-[100%]"-->
<!--        :text="notice"-->
<!--      />-->
<!--    </div>-->
    <!--    <div class="w-[40%] flex items-center justify-between bg-[#FFE5EE] px-[10px]"> -->
    <!--      <div v-for="(item, i) in navList" :key="i" class="flex flex-col items-center justify-center" @click="toPage(item.path)"> -->
    <!--        <img class="w-[30px]" :src="item.icon" alt="" /> -->
    <!--        <p class="text-center text-[11px]"> -->
    <!--          {{ item.name }} -->
    <!--        </p> -->
    <!--      </div> -->
    <!--      <div class="flex flex-col items-center justify-center"> -->
    <!--        <img class="w-[30px]" :src="icon_yhk" alt="" /> -->
    <!--        <p class="text-center text-[11px]"> -->
    <!--          钱包管理 -->
    <!--        </p> -->
    <!--      </div> -->
    <!--      <div class="flex flex-col items-center justify-center"> -->
    <!--        <img class="w-[30px]" :src="ljcr" alt="" /> -->
    <!--        <p class="text-center text-[11px]"> -->
    <!--          存入 -->
    <!--        </p> -->
    <!--      </div> -->
    <!--    </div> -->
  </div>
</template>

<style scoped lang="scss">
.notice {
  //color: #2563eb!important;
  overflow: hidden;
  //background-image: linear-gradient(to right, #FF791F 0%, #F3C8AA 100%);
}

:deep(.van-icon__image) {
  width: 15px;
  height: 15px;
  margin-right: 6px;
}

:deep(.van-notice-bar) {
  color: #333;
  font-size: 12px;
  height: 30px;
  background-color: rgba(250, 250, 250, 0);
  //border: 1px solid #fafafa;
}
</style>
