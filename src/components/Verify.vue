<script setup lang="ts">
import Vcode from "vue3-puzzle-vcode";
const commonStore = useCommonStore()
const isShow = ref(false);

const onShow = () => {
    isShow.value = true;
};

const onClose = () => {
    isShow.value = false;
};

const onSuccess = () => {
    onClose(); // 验证成功，手动关闭模态框
    commonStore.setVerify(true)
};

</script>

<template>
    <div class="w-full h-full bg-[#fff] flex justify-center items-center">
        <Vcode :show="isShow" @success="onSuccess" @close="onClose"/>
        <div class="flex flex-col justify-between h-[65px] w-[60%]">
            <div class="text-center">
                人機身份驗證，請完成驗證操作
            </div>
            <button class="p-[5px]"  @click="onShow">點擊開始驗證>>></button>
        </div>
    </div>
</template>

<style scoped lang="scss">

</style>
