<template>
  <transition name="content-trans" mode="out-in">
    <router-view :key="$route.name" />
  </transition>
</template>

<script>
export default {
  name: 'AdminContent'
}
</script>

<style scoped>
.content-trans-leave-active,
.content-trans-enter-active {
  transition: all 0.25s;
}

.content-trans-enter {
  opacity: 0;
  transform: translateY(-20px);
}

.content-trans-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>