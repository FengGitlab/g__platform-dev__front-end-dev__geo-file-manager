<template>
  <el-container class="admin-container" v-loading.lock="!user.username">
    <el-header class="admin-header">
      <admin-header :user="user" />
    </el-header>
    <el-container>
      <el-aside class="admin-aside">
        <nav-menu class="admin-nav-menu" v-if="user.username" :user="user" />
      </el-aside>
      <el-main class="admin-main">
        <admin-content />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import NavMenu from './NavMenu'
import AdminHeader from './Header'
import AdminContent from './Content'
import request from '@/utils/requestUtils'

export default {
  name: 'AdminLayout',
  components: {
    NavMenu,
    AdminHeader,
    AdminContent
  },
  mounted() {
    this.fetchUser()
  },
  data() {
    return {
      user: {}
    }
  },
  methods: {
    fetchUser() {
      this.fetching = true
      request
        .get('/api/security/user')
        .then(result => {
          this.user = result.data
          this.fetching = false
        })
        .catch(error => {
          this.fetching = false
        })
    }
  }
}
</script>

<style scoped>
.admin-container {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
}

.admin-header {
  background-color: #26a;
  line-height: 60px;
}

.admin-main {
  padding: 10px;
  overflow: hidden;
}

.admin-nav-menu {
  height: 100%;
}
</style>