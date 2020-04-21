<template>
  <div class="login-card-background">
    <el-card class="login-card">
      <el-row class="login-logo">{{ title }}</el-row>
      <el-form>
        <el-form-item label="账户">
          <el-input v-model="username" @keyup.enter.native="fetchLogin" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input type="password" v-model="password" @keyup.enter.native="fetchLogin" />
        </el-form-item>
        <el-form-item>
          <el-button class="login-btn" type="primary" :loading="logining" @click="fetchLogin">登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import project from '@/configs/project'
import nav from '@/configs/nav'
import request from '@/utils/requestUtils'
import { setToken } from '@/utils/tokenUtils'

export default {
  data() {
    let title = project.title

    return {
      title: title,

      username: '',
      password: '',

      logining: false
    }
  },
  methods: {
    fetchLogin() {
      this.logining = true
      request
        .post('/api/security/login', null, {
          params: { username: this.username, password: this.password }
        })
        .then(result => {
          setToken(result.data)
          this.logining = false
          this.$router.push({name: 'Admin'})
        })
        .catch(error => {
          this.logining = false
        })
    }
  }
}
</script>

<style scoped>
.login-card-background {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background-color: #fafafa;
}

.login-card {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  width: 400px;
  height: 326px;
}

.login-logo {
  text-align: center;
  line-height: 40px;
  color: #909399;
}

.login-btn {
  width: 100%;
}
</style>