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
    console.log( 123145 )
    commonStore.setVerify(true)
};

</script>

<template>
    <div class="w-full h-full bg-[#ccc] flex justify-center items-center">
        <Vcode :show="isShow" @success="onSuccess" @close="onClose"/>
        <div class="flex flex-col justify-between h-[45px] w-[60%]">
            <div class="text-center">
                开启样式
            </div>
            <button @click="onShow">开始验证>>></button>
        </div>
    </div>
</template>

<style scoped lang="scss">

</style>
