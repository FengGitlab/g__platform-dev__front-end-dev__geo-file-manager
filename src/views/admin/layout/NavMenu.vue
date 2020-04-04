<template>
  <el-menu class="nav-menu" router :default-active="activeIndex">
    <template v-for="item of items">
      <el-menu-item
        class="nav-menu-item"
        v-if="!item.children"
        :key="item.name"
        :index="path + '/' + item.path"
      >
        <span>{{ item.meta.title }}</span>
      </el-menu-item>
      <sub-menu
        v-else
        :key="item.name"
        :title="item.meta.title"
        :items="item.children"
        :path="path + '/' + item.path"
        :whitelist="whitelist"
      />
    </template>
  </el-menu>
</template>

<script>
import SubMenu from './SubMenu'
import { getWhitelistFromUser, getNavWithWhitelist } from '@/utils/menuUtils'

export default {
  name: 'NavMenu',
  components: {
    SubMenu
  },
  props: {
    user: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    let adminRoot = this.$router.options.routes.filter(
      r => r.meta && r.meta.adminRoot
    )[0]

    let activeIndex = this.$route.path
    let path = adminRoot.path
    let whitelist = this.user.root ? '' : getWhitelistFromUser(this.user)
    let items = this.user.root
      ? adminRoot.children
      : getNavWithWhitelist(adminRoot.children, whitelist)

    return {
      items: items,
      whitelist: whitelist,
      path: path,
      activeIndex: activeIndex
    }
  }
}
</script>

<style scoped>
.nav-menu {
  background-color: #fafafa;
}

.nav-menu-item {
  background-color: #fafafa;
}

.nav-name {
  margin-left: 10px;
  color: #909399;
}
</style>