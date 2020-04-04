<template>
  <el-input class="entity-search" placeholder="搜索值" v-model="val" clearable @keyup.enter.native="handleSearch">
    <template slot="prepend">
      <!-- 搜索字段 -->
      <el-select class="search-field-select" placeholder="字段" v-model="field" clearable>
        <el-option v-for="col of cols" :key="col.field" :label="col.label" :value="col.field" />
      </el-select>

      <!-- 搜索方式 -->
      <el-select class="match-type-select" placeholder="方式" v-model="type" clearable>
        <el-option v-for="type of types" :key="type.value" :label="type.label" :value="type.value" />
      </el-select>
    </template>

    <!-- 按钮 -->
    <el-button slot="append" icon="el-icon-search" @click="handleSearch" />
  </el-input>
</template>

<script>
import search from '@/configs/search'

export default {
  name: 'EntitySearch',
  props: {
    cols: {
      type: Array,
      default() {
        return []
      }
    }
  },
  data() {
    return {
      types: search.matchTypes,
      field: '',
      val: '',
      type: ''
    }
  },
  methods: {
    handleSearch() {
      this.$emit('search', this.field, this.type, this.val)
    }
  }
}
</script>

<style scoped>
.entity-search {
  width: auto;
  min-width: 500px;
}

.search-field-select {
  width: 150px;
  margin-right: 0;
}

.match-type-select {
  width: 100px;
  margin-left: 0;
}
</style>