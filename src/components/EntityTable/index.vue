<template>
  <el-table
    height="calc(100vh - 220px)"
    v-loading.lock="loading"
    show-overflow-tooltip
    highlight-current-row
    row-key="id"
    :lazy="!expandAll"
    :load="loadChildren"
    :default-expand-all="expandAll"
    :tree-props="{children: expandAll ? children : '',  hasChildren: expandAll ? '' : children}"
    :data="elements"
    :row-class-name="rowClassName"
    @row-dblclick="handleEdit"
    @sort-change="handleSort"
    @selection-change="handleSelect"
  >
    <!-- 选择框 -->
    <el-table-column align="center" width="60" type="selection" min-width="5%" />

    <!-- 实体数据 -->
    <el-table-column
      v-for="(col, index) of cols"
      :key="index"
      :label="col.label"
      :prop="col.field"
      :sortable="col.sortable ? 'custom' : false"
      :min-width="col.width + '%'"
      :header-align="index === 0 && children ? 'left' : (col.align || 'center')"
      :align="index === 0 && children ? 'left' : (col.align || 'center')"
    >
      <template
        slot-scope="scope"
      >{{ col.formatter ? col.formatter(scope.row) : col.field ? scope.row[col.field] : '' }}</template>
    </el-table-column>

    <el-table-column
      align="center"
      width="60"
      label="添加"
      min-width="10%"
      v-if="editable && children"
    >
      <el-button
        slot-scope="scope"
        type="text"
        icon="el-icon-plus"
        size="small"
        @click="handleAddChild(scope.row)"
      />
    </el-table-column>
  </el-table>
</template>

<script>
export default {
  name: 'EntityTable',
  props: {
    cols: {
      type: Array,
      default() {
        return []
      }
    },
    elements: {
      type: Array,
      default() {
        return []
      }
    },
    loading: {
      default: false
    },
    children: {
      type: String,
      default: ''
    },
    editable: {
      default: true
    },
    expandAll: {
      default: true
    },
    rowClassName: {
      type: Function,
      default() {
        return () => {}
      }
    }
  },
  methods: {
    handleEdit(row) {
      if (this.editable) {
        this.$emit('edit', row)
      }
    },
    handleSort({ prop, order }) {
      let field = prop
      let direction = ''
      switch (order) {
        case 'ascending':
          direction = 'ASC'
          break
        case 'descending':
          direction = 'DESC'
          break
        default:
          field = ''
          break
      }
      this.$emit('sort', field, direction)
    },
    handleSelect(rows) {
      this.$emit('select', rows)
    },
    handleAddChild(row) {
      this.$emit('add-child', row)
    },
    loadChildren(tree, treeNode, resolve) {
      resolve(tree[this.children])
    }
  }
}
</script>