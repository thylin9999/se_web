<script setup lang="ts">
import { showConfirmDialog, showSuccessToast } from 'vant'

const user = useUserStore()
const { fetchGlobalUserInfo } = useGlobalData()
const router = useRouter()
const userInfo = reactive({
  real_name: user.userInfo.real_name,
  mobile: user.userInfo.mobile,
  nickname: user.userInfo.nickname,
})

function toPage(path: string) {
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

async function onSubmit(values: any) {
  const res = await updateUserInfo({
    real_name: values.real_name,
    mobile: values.mobile,
    nickname: values.nickname,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)

    fetchGlobalUserInfo()
    if (!user.userInfo.trade_password) {
      showConfirmDialog({
        title: '親切なヒント',
        message: '取引パスワードをまだ設定していません',
        className: 'app-dialog',
        confirmButtonText: 'もちろん',
      }).then((result) => {
        router.push('/my/userCenter/tradePassword')
      })
    }
    else {
      toPage('/my/userCenter/payCard')
    }
  }
}
</script>

<template>
  <div class="h-full w-full">
    <NavBar title="基本情報" />
    <div class="w-full bg-white pb-[40px]">
      <div class="w-full flex-col-center pt-[20px]">
        <van-uploader :after-read="afterRead">
          <UserAvatar round class="h-[64px] w-[64px]" :src="user.userInfo.url_img" />
        </van-uploader>

        <span class="mb-[16px] mt-[8px] font-500">完全な基本情報</span>
      </div>

      <van-form class="mt-[20px]" @submit="onSubmit">
        <van-cell-group>
          <van-field
            v-model="userInfo.real_name" label="本名" placeholder="本名を入力してください" required name="real_name"
            :rules="[{ required: true, message: '本名を入力してください' }]" :disabled="user.userInfo.real_name"
          />
          <van-field
            v-model="userInfo.nickname" name="nickname" label="ユーザー名" placeholder="ユーザー名を入力してください"
            :rules="[{ required: true, message: 'ユーザー名を入力してください' }]"
          />
          <van-field
            v-model="userInfo.mobile" name="mobile" label="携帯電話番号" placeholder="携帯電話番号を入力してください"
            :rules="[{ pattern: /^\d*$/, message: '数字を入力してください' }, { required: true, message: '携帯電話番号を入力してください' }]"
          />
        </van-cell-group>
        <div class="mt-[20px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block color="#269E89" class="!text-[15px]" native-type="submit">
              送信
            </van-button>
          </div>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped></style>

<route lang="yaml">
meta:
  layout: user
</route>
