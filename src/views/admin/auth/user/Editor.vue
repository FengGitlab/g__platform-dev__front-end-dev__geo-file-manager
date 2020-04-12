<template>
  <el-dialog
    width="760px"
    :title="formData.id ? '#' + formData.id : '新建'"
    :visible="editShow"
    :close-on-click-modal="false"
    @close="close"
  >
    <el-form
      ref="form"
      label-width="120px"
      v-loading.lock="loading"
      :model="formData"
      :rules="editShow ? rules : {}"
      :validate-on-rule-change="false"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <!-- prop 作为校验 rules 的键 ， v-model 用于数据 -->
          <el-form-item label="用户名" prop="username">
            <el-input v-model="formData.username" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="密码" prop="password">
            <el-input type="password" v-model="formData.password" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="登录失败次数" prop="loginFailTimes">
            <el-input v-model.number="formData.loginFailTimes" />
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
          <el-form-item label="角色" prop="roleIds">
            <el-transfer
              v-model="formData.roleIds"
              filterable
              :data="options.roles"
              :props="{key: 'id', label: 'name'}"
              :titles="['所有角色', '已选角色']"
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

export default {
  data() {
    // 表单预置数据
    let defaultFormData = {
      id: '',
      username: '',
      password: '',
      loginFailTimes: 0,
      disabled: false,
      roleIds: []
    }

    // 表单校验规则
    let rules = {
      username: [
        {
          type: 'string',
          required: true,
          message: '非空字段',
          trigger: 'change'
        }
      ],
      loginFailTimes: [
        {
          type: 'number',
          required: true,
          message: '非空字段',
          trigger: 'blur'
        }
      ]
    }

    return {
      editUrl: '',
      formData: defaultFormData,
      defaultFormData: defaultFormData,
      rules: rules,

      options: {},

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
            .post('/api/admin/user', null, {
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
        .get('/api/admin/user/options')
        .then(result => {
          this.options = result.data
          this.loading = false
        })
        .catch(error => {
          this.loading = false
        })
    },
    edit(entity) {
      this.fetchOptions() // 获取可选项

      this.formData = copyValues(entity, this.defaultFormData) // 单独构建的表单项
      this.formData.roleIds = entity.roles // 填充 roleIds
        ? entity.roles.map(role => role.id)
        : []

      this.editShow = true // 弹窗显示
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