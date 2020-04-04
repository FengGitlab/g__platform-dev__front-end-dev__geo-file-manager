<template>
  <div class="header-row">
    <span class="logo">{{ title }}</span>
    <el-dropdown class="user" v-show="user.username" @command="handleUserCommand">
      <div class="user-display">
        <i class="el-icon-user"></i>
        <span class="username">{{ user.username }}</span>
        <i class="el-icon-arrow-down el-icon--right"></i>
      </div>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item command="logout">注销</el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
  </div>
</template>

<script>
import project from '@/configs/project'
import { removeToken } from '@/utils/tokenUtils'

export default {
  name: 'AdminHeader',
  props: {
    user: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    let title = project.title

    return {
      title: title
    }
  },
  methods: {
    handleUserCommand(command) {
      switch (command) {
        case 'logout':
          removeToken()
          this.$router.push({ name: 'Login' })
          break
      }
    }
  }
}
</script>

<style scoped>
.logo {
  color: #f2f6fc;
  font-size: 20px;
  float: left;
}

.user {
  color: #f2f6fc;
  float: right;
}

.user-display {
  cursor: pointer;
}

.username {
  margin: 0 10px;
}
</style>