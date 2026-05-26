<script setup lang="ts">
// import default_avatar from '~/assets/images/app/no_text_icon.png'
import default_avatar from '~/assets/images/app/default_avatar.png'

const props = defineProps({
  src: String,
  round: Boolean,
  class: String,
})
const common = useCommonStore()
</script>

<template>
  <van-image
    :round="props.round"
    :class="props.class"
    :src="props.src ? default_avatar : default_avatar "
  />
</template>

<style scoped>

</style>
