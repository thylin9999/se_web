<script setup lang="ts">
import { showConfirmDialog, showSuccessToast } from 'vant'

const { t } = useI18n()
const user = useUserStore()
const { fetchGlobalUserInfo } = useGlobalData()
const router = useRouter()
const userInfo = reactive({
  real_name: user.userInfo.real_name,
  mobile: user.userInfo.mobile,
  nickname: user.userInfo.nickname,
  email: user.userInfo.email,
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
    email: values.email,
  })
  if (res.code === 200) {
    showSuccessToast(res.msg)

    fetchGlobalUserInfo()
    if (!user.userInfo.trade_password) {
      showConfirmDialog({
        title: t('common.tip'),
        message: t('my.tradePwdUnset'),
        className: 'app-dialog',
        confirmButtonText: t('common.confirm'),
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
    <NavBar :title="t('my.baseInfo')" />
    <div class="w-full bg-white pb-[40px]">
      <div class="w-full flex-col-center pt-[20px]">
        <van-uploader :after-read="afterRead" disabled>
          <UserAvatar size="lg" :src="user.userInfo.url_img" />
        </van-uploader>

        <span class="mb-[16px] mt-[8px] font-500">{{ t('my.completeProfile') }}</span>
      </div>

      <van-form class="mt-[20px]" @submit="onSubmit">
        <van-cell-group>
          <van-field
            v-model="userInfo.real_name" :label="t('my.realName')" :placeholder="t('my.pleaseRealName')" required name="real_name"
            :rules="[{ required: true, message: t('my.pleaseRealName') }]" :disabled="user.userInfo.real_name"
          />
          <van-field
            v-model="userInfo.nickname" name="nickname" :label="t('my.nickname')" :placeholder="t('my.pleaseNickname')"
            :rules="[{ required: true, message: t('my.pleaseNickname') }]"
          />
          <van-field
            v-model="userInfo.mobile" name="mobile" :label="t('my.mobile')" :placeholder="t('my.pleaseMobile')"
            :rules="[{ pattern: /^\d*$/, message: t('my.pleaseNumber') }, { required: true, message: t('my.pleaseMobile') }]"
          />
          <van-field v-model="userInfo.email" name="email" disabled :label="t('my.email')" />
        </van-cell-group>
        <div class="mt-[20px] w-full flex-center">
          <div class="w-[300px]">
            <van-button round block type="primary" native-type="submit">
              {{ t('common.submit') }}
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
