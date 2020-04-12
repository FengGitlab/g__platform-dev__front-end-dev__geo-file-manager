<template>
  <el-dialog
    width="80%"
    :title="formData.id ? '#' + formData.id : '新建'"
    :visible="editShow"
    :close-on-click-modal="false"
    @close="close"
  >
    <el-form ref="form" resize="vertical" label-width="60px">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="时间">
            <el-input :value="formData.time" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="异常">
            <el-input :value="formData.name" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item label="详情" prop="content">
          <el-input type="textarea" :value="formData.content" :rows="20" />
        </el-form-item>
      </el-row>
    </el-form>
  </el-dialog>
</template>

<script>
import request from '@/utils/requestUtils'
import { copyValues } from '@/utils/objectUtils'

export default {
  data() {
    // 表单预置数据
    let defaultFormData = {
      id: '',
      time: 0,
      name: '',
      content: ''
    }

    return {
      formData: defaultFormData,
      defaultFormData: defaultFormData,
      options: {},
      editShow: false
    }
  },
  methods: {
    edit(entity) {
      this.formData = copyValues(entity, this.defaultFormData)
      this.editShow = true
    },
    finish() {
      this.editShow = false
      this.formData = this.defaultFormData
      this.$emit('finish')
    },
    close() {
      this.editShow = false
      this.formData = this.defaultFormData
      this.$emit('close')
    }
  }
}
</script>