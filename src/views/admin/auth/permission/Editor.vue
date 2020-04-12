<template>
  <el-dialog
    width="400px"
    :title="formData.id ? '#' + formData.id : '新建'"
    :visible="editShow"
    :close-on-click-modal="false"
    @close="close"
  >
    <el-form
      ref="form"
      label-width="60px"
      v-loading.lock="loading"
      :model="formData"
      :rules="editShow ? rules : {}"
      :validate-on-rule-change="false"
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
      this.$refs.form.validate(valid => {
        if (valid) {
          this.loading = true
          request
            .post('/api/admin/permission', null, {
              params: this.formData
            })
            .then(result => {
              this.finish()
              this.loading = false
            })
            .catch(error => {
              this.loading = false
            })
        }
      })
    },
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
  },
  computed: {
    title() {
      return getTitleByPermission(this.formData.name)
    }
  }
}
</script>