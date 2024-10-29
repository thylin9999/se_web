<script setup lang="ts">
import {showSuccessToast} from 'vant'
import walletNav from './walletNav.vue'
import edit from '~/assets/images/icons/icon_edit.png'
import setting from '~/assets/images/icons/icon_setting.png'
import kf from '~/assets/images/icons/kf.png'

const common = useCommonStore()
// import message from '~/assets/images/icons/icon_messages.png'
// import headerBg from '~/assets/images/trade/header_bg.png'

const {fetchGlobalUserInfo} = useGlobalData()
const user = useUserStore()
const router = useRouter()

function toPage(path: string) {
    if (path && path === '/customer')
        window.location.href = common.config.kefu_link2
    else
        router.push(path)
}

async function afterRead(file: any) {
    const formData = new FormData()
    formData.append('avatar', file.file)
    const res = await uploadAvatar(formData)
    if (res.data.code === 200) {
        showSuccessToast(res.data.msg)
        fetchGlobalUserInfo()
    }
}
</script>

<template>
    <div
        class="bg-header-liner h-[205px] w-full px-[15px] py-[20px]"
    >
        <div class="flex-between-center">
            <!--      <img :src="kf" class="w-[24px]" alt="" @click="toPage('/customer')" />-->
        </div>
        <div class="mb-[20px] w-full flex justify-between items-center">
            <div class="flex">
                <van-uploader :after-read="afterRead">
                    <UserAvatar
                        round
                        class="h-[60px] w-[60px]"
                        :src="user.userInfo.url_img"
                    />
                </van-uploader>
                <div class="mt-[10px]" @click="toPage('/my/userCenter')">
        <span class="mx-[6px] max-w-[120px] text-nowrap-ellipsis text-lg text-[#000]">
            {{ user.userInfo.username }}</span>
                    <img :src="edit" alt="" class="w-[16px]"/>
                </div>
            </div>
            <img :src="setting" class="ml-[10px] w-[24px]" alt="" @click="toPage('/my/setting')"/>

        </div>

        <div class="info-top m-auto h-[90px] w-[96%] flex-between-center">
            <div class="w-[50%] flex-col-center">
                <span class="mb-[4px] text-[22px] text-[#000]">{{ formatAmount(user.balance, 2) }}</span>
                <span class="text-[#000]">持倉賬戶</span>
            </div>
            <div class="w-[50%] flex-col-center">
                <span class="mb-[6px] text-[22px] text-[#000]">{{ formatAmount(user.userInfo.profit, 2)
                    }}</span>
                <span class="text-[#000]">今日盈虧</span>
            </div>
        </div>

        <div class="info-box mt-[20px] flex-col">
            <div class="card relative">
                <walletNav no-bg/>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.info-box {
    border-radius: 10px;
    background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.60) 0%, rgba(255, 255, 255, 0.20) 100%);
    box-shadow: inset 0 -1px 0 0 #ddd4c9;
}

.info-top {
    background-image: linear-gradient(180deg, #FCDFDF 0%, #FFFFFF 100%);
    box-shadow: 0 0 2px 0 rgba(0,0,0,0.20);
    border-radius: 10px;
}

.flex-between-center {
    justify-content: flex-end;
}
</style>
