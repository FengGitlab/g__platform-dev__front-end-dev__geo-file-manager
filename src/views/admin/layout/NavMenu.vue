<template>
  <el-menu class="nav-menu" :default-active="activeIndex">
    <template v-for="item of items">
      <el-menu-item
        class="nav-menu-item"
        v-if="!item.children"
        :key="item.name"
        :index="item.name"
        @click="$router.push({name: item.name})"
      >
        <span>{{ item.meta.title }}</span>
      </el-menu-item>
      <sub-menu
        v-else
        :key="item.name"
        :index="item.name"
        :title="item.meta.title"
        :items="item.children"
      />
    </template>
  </el-menu>
</template>

<script>
import nav from '@/configs/nav'
import SubMenu from './SubMenu'
import { getNavFromUser } from '@/utils/menuUtils'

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
    let activeIndex = this.$route.name
    let items = this.user.root ? nav : getNavFromUser(this.user)

    return {
      items: items,
      activeIndex: activeIndex
    }
  },
  watch: {
    $route(next, prev) {
      this.activeIndex = this.$route.name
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