<template>
  <el-dialog
    width="720px"
    :title="formData.id ? '#' + formData.id : '新建'"
    :visible="editShow"
    :close-on-click-modal="false"
    @close="finish"
  >
    <el-form
      ref="form"
      label-width="100px"
      v-loading.lock="loading"
      :model="formData"
      :rules="rules"
    >
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="名称" prop="name">
            <el-input v-model="formData.name" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="排序号" prop="sort">
            <el-input v-model.number="formData.sort" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="禁用" prop="disabled">
            <el-switch v-model="formData.disabled" active-color="#ff4949" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item class="entity-form-btns">
        <el-button type="primary" :loading="loading" @click="fetchSave">保存</el-button>
      </el-form-item>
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
      name: '',
      sort: 100,
      disabled: false,
      'parent.id': null
    }

    // 表单校验规则
    let rules = {
      sort: [
        {
          type: 'number',
          required: true,
          message: '非空字段',
          trigger: 'blur'
        }
      ]
    }

    return {
      formData: defaultFormData,
      defaultFormData: defaultFormData,
      rules: rules,
      editShow: false,
      loading: false
    }
  },
  methods: {
    fetchSave() {
      this.loading = true
      request
        .post('/api/admin/category', null, {
          params: this.formData
        })
        .then(result => {
          this.finish(true)
          this.loading = false
        })
        .catch(error => {
          this.loading = false
        })
    },
    edit(entity) {
      this.formData = copyValues(entity, this.defaultFormData)
      this.editShow = true
    },
    finish(refetch) {
      this.editShow = false
      this.formData = this.defaultFormData
      this.$refs.form.clearValidate()
      this.$emit('finish', refetch) // 是否重新获取列表
    }
  }
}
</script>