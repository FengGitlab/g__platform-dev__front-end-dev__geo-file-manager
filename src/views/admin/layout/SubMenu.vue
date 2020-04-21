<template>
  <el-submenu class="nav-sub-menu" :index="index">
    <span slot="title">{{ title }}</span>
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
        :items="item.children"
      />
    </template>
  </el-submenu>
</template>

<script>
export default {
  name: 'SubMenu',
  props: ['index', 'title', 'items']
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