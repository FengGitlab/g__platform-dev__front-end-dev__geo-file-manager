<template>
  <el-input :placeholder="placeholder" v-model="path">
    <el-upload
      slot="append"
      :action="fileUploadUrl"
      :show-file-list="false"
      :headers="headers"
      :on-success="handleSuccess"
    >
      <el-button icon="el-icon-upload2" slot="trigger" />
      <a class="download-link" download v-show="this.path" :href="downloadUrl">
        <el-button icon="el-icon-download" />
      </a>
    </el-upload>
  </el-input>
</template>

<script>
import project from '@/configs/project'
import { getToken } from '@/utils/tokenUtils'

export default {
  name: 'FileInput',
  props: {
    placeholder: {
      type: String,
      default: ''
    },
    value: {
      type: String,
      default: ''
    }
  },
  mounted() {
    this.path = this.value
  },
  data() {
    return {
      path: '',
      fileUploadUrl: project.baseRequestUrl + '/api/file',
      headers: {
        Token: getToken()
      }
    }
  },
  methods: {
    handleSuccess(response) {
      this.path = response.data
    }
  },
  watch: {
    path(next) {
      this.$emit('input', next)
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
a {
  text-decoration: none;
  color: inherit;
}

.download-link {
  display: inline-block;
  margin-left: 20px !important;
}

.download-link button {
  margin-left: 0;
  border-radius: 0 !important;
  border-left: 1px solid #dcdfe6 !important;
}
</style>