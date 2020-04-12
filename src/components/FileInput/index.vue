<template>
  <el-input :placeholder="placeholder" v-model="path">
    <el-upload
      slot="append"
      :action="fileUploadUrl"
      :show-file-list="false"
      :headers="headers"
      :on-success="handleSuccess"
    >
      <el-button icon="el-icon-folder-opened" />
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
  }
}
</script>