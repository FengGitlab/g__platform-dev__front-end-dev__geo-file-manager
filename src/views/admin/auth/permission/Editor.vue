<template>
  <el-dialog
    width="400px"
    :title="formData.id ? '#' + formData.id : '新建'"
    :visible="editShow"
    :close-on-click-modal="false"
    @close="finish"
  >
    <el-form
      ref="form"
      label-width="60px"
      v-loading.lock="loading"
      :model="formData"
      :rules="rules"
    >
      <el-form-item label="名称" prop="name">
        <el-tooltip placement="top" :content="title">
          <el-input v-model="formData.name" />
        </el-tooltip>
      </el-form-item>
      <el-form-item label="禁用" prop="disabled">
        <el-switch v-model="formData.disabled" active-color="#ff4949" />
      </el-form-item>
      <el-form-item class="entity-form-btns">
        <el-button type="primary" :loading="loading" @click="fetchSave">保存</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<script>
import request from '@/utils/requestUtils'
import { copyValues } from '@/utils/objectUtils'
import { getTitleByPermission } from '@/utils/menuUtils'

export default {
  data() {
    let defaultFormData = {
      id: '',
      name: 'PMSN_',
      disabled: false
    }

    let rules = {
      name: [
        {
          type: 'string',
          required: true,
          message: '非空字段',
          trigger: 'blur'
        }
      ]
    }

    return {
      formData: defaultFormData,
      defaultFormData: defaultFormData,
      options: {},
      rules: rules,
      editShow: false,
      loading: false
    }
  },
  methods: {
    fetchSave() {
      this.loading = true
      request
        .post('/api/admin/permission', null, {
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
      this.entity = {} // 清除
      this.$refs.form.clearValidate()
      this.$emit('finish', refetch) // 是否重新获取表单
    }
  },
  computed: {
    title() {
      return getTitleByPermission(this.formData.name)
    }
  }
}
</script>