<template>
  <el-submenu class="nav-sub-menu" :index="path">
    <span slot="title">{{ title }}</span>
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
        :items="item.children"
        :path="path + '/' + item.path"
        :index="path + '/' + item.path"
      />
    </template>
  </el-submenu>
</template>

<script>
export default {
  name: 'SubMenu',
  props: ['title', 'items', 'path', 'whitelist']
}
</script>

<style scoped>
.nav-sub-menu {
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