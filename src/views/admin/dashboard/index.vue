<template>
  <!-- 简单的文件上传案例 -->
  <div>
    <!-- <file-input v-model="path"/> -->
    <img-input v-model="path"/>
  </div>
</template>

<script>
import project from '@/configs/project'

export default {
  data() {
    return {
      path: ''
    }
  }
}
</script>

<style scoped>
</style>