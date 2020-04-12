<template>
  <!-- 简单的文件上传案例 -->
  <div>
    <el-upload
      class="upload-demo"
      :multiple="false"
      :show-file-list="false"
      :action="fileUploadUrl"
      :on-success="handleSuccess"
    >
      <el-button size="small" type="primary">点击上传</el-button>
    </el-upload>
    <a :href="downloadUrl" download>{{ path }}</a>
  </div>
</template>

<script>
import project from '@/configs/project'

export default {
  data() {
    return {
      fileUploadUrl: project.baseRequestUrl + '/api/file',
      fileList: [],
      path: ''
    }
  },
  methods: {
    handleSuccess(response) {
      this.path = response.data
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