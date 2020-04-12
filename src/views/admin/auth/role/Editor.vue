<template>
  <el-dialog
    width="700px"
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
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="名称" prop="name">
            <el-input v-model="formData.name" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="禁用" prop="disabled">
            <el-switch v-model="formData.disabled" active-color="#ff4949" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="权限" prop="permissionIds">
            <el-transfer
              v-model="formData.permissionIds"
              filterable
              :data="options.permissions"
              :props="{key: 'id', label: 'name'}"
              :titles="['所有权限', '已选权限']"
            />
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
import { getTitleByPermission } from '@/utils/menuUtils'

export default {
  data() {
    let defaultFormData = {
      id: '',
      name: 'ROLE_',
      disabled: false,
      permissionIds: []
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
            .post('/api/admin/role/page', null, {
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
    fetchOptions() {
      this.loading = true
      request
        .get('/api/admin/role/options')
        .then(result => {
          result.data.permissions.forEach(permission => {
            permission.name = getTitleByPermission(permission.name)
          })
          this.options = result.data
          this.loading = false
        })
        .catch(error => {
          this.loading = false
        })
    },
    edit(entity) {
      this.fetchOptions()

      this.formData = copyValues(entity, this.defaultFormData)
      this.formData.permissionIds = entity.permissions
        ? entity.permissions.map(permission => permission.id)
        : [] // 填充 permissionIds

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