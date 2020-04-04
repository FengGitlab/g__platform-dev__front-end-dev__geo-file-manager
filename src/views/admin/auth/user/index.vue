<template>
  <el-container class="entity-container">
    <el-header class="entity-header">
      <!-- 搜索 -->
      <entity-search :cols="searchCols" @search="handleSearch" />

      <!-- 按钮组 -->
      <el-button-group>
        <el-button icon="el-icon-refresh" :loading="fetching" @click="fetchPage" />
        <el-button icon="el-icon-plus" @click="handleEdit" />
        <el-button icon="el-icon-delete" :loading="deleting" @click="handleDelete" />
      </el-button-group>
    </el-header>

    <el-main class="entity-main">
      <!-- 数据表 -->
      <entity-table
        :cols="cols"
        :elements="pageData.content"
        :loading="fetching"
        @edit="handleEdit"
        @sort="handleSort"
        @select="handleSelect"
      />
    </el-main>

    <el-footer class="entity-footer">
      <!-- 分页 -->
      <entity-pagination
        :total="pageData.totalElements"
        :current="requestParams.pageNumber"
        @resize="handlePageSizeChange"
        @change="handlePageNumberChange"
      />
    </el-footer>

    <!-- 编辑 -->
    <editor ref="editor" @finish="handleEditFinish" />
  </el-container>
</template>

<script>
import EntitySearch from '@/components/EntitySearch'
import EntityTable from '@/components/EntityTable'
import EntityPagination from '@/components/EntityPagination'
import Editor from './Editor'
import request from '@/utils/requestUtils'

export default {
  components: {
    EntitySearch,
    EntityTable,
    EntityPagination,
    Editor
  },
  data() {
    let cols = [
      {
        field: 'id',
        label: 'ID',
        sortable: true,
        searchable: true,
        width: 10,
        formatter(row) {
          return row.id
        }
      },
      {
        field: 'username',
        label: '用户名',
        sortable: true,
        searchable: true,
        width: 20,
        formatter(row) {
          return row.username
        }
      },
      {
        field: 'loginFailTimes',
        label: '登录失败次数',
        sortable: true,
        searchable: true,
        width: 20,
        formatter(row) {
          return row.loginFailTimes
        }
      },
      {
        field: 'createTime',
        label: '创建时间',
        sortable: true,
        searchable: true,
        width: 20,
        formatter(row) {
          return row.createTime
        }
      },
      {
        field: 'updateTime',
        label: '更新时间',
        sortable: true,
        searchable: true,
        width: 20,
        formatter(row) {
          return row.updateTime
        }
      },
      {
        field: 'disabled',
        label: '禁用',
        sortable: true,
        searchable: true,
        width: 10,
        formatter(row) {
          return row.disabled ? '禁用' : '启用'
        }
      }
    ]
    let searchCols = cols.filter(col => col.searchable)

    return {
      // 字段
      cols: cols,
      searchCols: searchCols,

      // 查询参数
      requestParams: {
        pageNumber: 0,
        pageSize: 0,
        matchType: '',
        searchField: '',
        searchVal: '',
        sortField: '',
        direction: ''
      },

      // 分页信息
      pageData: {},

      // 多选 id
      selectedIds: [],

      // 加载
      fetching: false,
      deleting: false
    }
  },
  methods: {
    fetchPage() {
      this.fetching = true
      request
        .get('/api/admin/user/page', { params: this.requestParams })
        .then(result => {
          this.pageData = result.data
          this.fetching = false
        })
        .catch(error => {
          this.fetching = false
        })
    },
    fetchDelete() {
      this.deleting = true
      request
        .delete('/api/admin/user', {
          params: { ids: this.selectedIds }
        })
        .then(result => {
          this.deleting = false
          this.fetchPage()
        })
        .catch(error => {
          this.deleting = false
        })
    },
    handleSearch(field, type, val) {
      this.requestParams.pageNumber = 0
      this.requestParams.searchField = field
      this.requestParams.matchType = type
      this.requestParams.searchVal = val
      this.fetchPage()
    },
    handlePageSizeChange(size) {
      this.requestParams.pageSize = size
      this.fetchPage()
    },
    handlePageNumberChange(number) {
      this.requestParams.pageNumber = number
      this.fetchPage()
    },
    handleEdit(entity) {
      this.$refs.editor.edit(entity)
    },
    handleEditFinish(refetch) {
      refetch && this.fetchPage()
    },
    handleSort(field, direction) {
      this.requestParams.sortField = field
      this.requestParams.direction = direction
      this.fetchPage()
    },
    handleSelect(rows) {
      this.selectedIds = rows.map(row => row.id)
    },
    handleDelete() {
      if (this.selectedIds.length <= 0) {
        return
      }
      this.$confirm(
        '即将删除 ' + this.selectedIds.length + ' 条数据',
        '请注意',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        this.fetchDelete()
      })
    }
  }
}
</script>