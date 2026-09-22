<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src?: string
    round?: boolean
    size?: 'sm' | 'md' | 'lg'
    class?: string
  }>(),
  {
    src: '',
    round: true,
    size: 'md',
  },
)

const imageFailed = ref(false)

const imageUrl = computed(() => props.src?.trim() || '')

const showImage = computed(() => !!imageUrl.value && !imageFailed.value)

watch(imageUrl, () => {
  imageFailed.value = false
})
</script>

<template>
  <div
    class="user-avatar"
    :class="[
      `user-avatar--${props.size}`,
      { 'user-avatar--round': props.round },
      props.class,
    ]"
  >
    <van-image
      v-if="showImage"
      class="user-avatar__image"
      :round="props.round"
      fit="cover"
      :src="imageUrl"
      @error="imageFailed = true"
    />
    <div v-else class="user-avatar__placeholder">
      <div i-carbon:user-filled class="user-avatar__icon" aria-hidden="true"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.user-avatar {
  flex-shrink: 0;
  overflow: hidden;
  background: linear-gradient(145deg, #fff7f0 0%, #ffe8d6 100%);
  box-shadow:
    inset 0 0 0 1px rgb(255 102 0 / 12%),
    0 2px 8px rgb(255 102 0 / 10%);

  &--round {
    border-radius: 50%;
  }

  &--sm {
    width: 34px;
    height: 34px;
  }

  &--md {
    width: 54px;
    height: 54px;
  }

  &--lg {
    width: 64px;
    height: 64px;
  }

  &__image,
  &__image :deep(.van-image__img) {
    display: block;
    width: 100%;
    height: 100%;
  }

  &__placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  &__icon {
    font-size: 52%;
    color: #ff6600;
  }

  &--sm .user-avatar__icon {
    font-size: 18px;
  }

  &--md .user-avatar__icon {
    font-size: 26px;
  }

  &--lg .user-avatar__icon {
    font-size: 30px;
  }
}
</style>
