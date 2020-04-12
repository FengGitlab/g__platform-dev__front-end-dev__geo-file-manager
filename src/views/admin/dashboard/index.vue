<template>
  <!-- 简单的文件上传案例 -->
  <div>
    <file-input v-model="path"/>
    <a :href="downloadUrl" download="">{{path}}</a>
  </div>
</template>

<script>
import project from '@/configs/project'
import FileInput from '@/components/FileInput'

export default {
  components: {
    FileInput
  },
  data() {
    return {
      path: ''
    }
  },
  computed: {
    downloadUrl() {
      return project.baseRequestUrl + '/api/file?path=' + this.path
    }
  }
}
</script>

<style scoped>
</style>