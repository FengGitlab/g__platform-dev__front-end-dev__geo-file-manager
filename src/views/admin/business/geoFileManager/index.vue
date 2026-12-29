<template>
  <el-container class="entity-container">
    <el-header class="entity-header">
      <!-- 按钮组 -->
      <el-button-group>
        <el-button icon="el-icon-refresh" :loading="fetching" @click="fetchPage" />
        <el-tooltip content="清理" placement="top">
          <el-button icon="el-icon-brush" @click="handleClean" />
        </el-tooltip>
        <el-tooltip content="发布" placement="top">
          <el-button icon="el-icon-finished" @click="handlePublish" />
        </el-tooltip>
      </el-button-group>
    </el-header>

    <el-main class="entity-main">
      <!-- 数据表 -->
      <entity-table
        children="children"
        :expand-all="false"
        :editable="false"
        :cols="cols"
        :elements="elements"
        :loading="fetching"
        :row-class-name="rowClassName"
        @select="handleSelect"
      />
    </el-main>

    <el-dialog
      width="400px"
      title="请选择工作区"
      :visible.sync="workspaceChooseShow"
      :close-on-click-modal="false"
      @close="workspace = ''"
    >
      <el-row class="workspace-row">
        <el-select
          class="workspace-select"
          v-model="workspace"
          v-loading="fetchingWorkspace"
          placeholder="Workspace"
          filterable
        >
          <el-option v-for="ws in workspaces" :key="ws" :label="ws" :value="ws" />
        </el-select>
      </el-row>
      <el-row class="workspace-row">
        <h3>请注意：</h3>
        <p>① 发布成功后请手动重载 GeoServer</p>
        <p>② 该操作不会影响已经发布的数据</p>
        <p>③ 键入以搜索</p>
      </el-row>
      <el-row class="workspace-row workspace-button-row">
        <el-button @click="workspaceChooseShow = false; workspace = ''">取消</el-button>
        <el-button type="primary" :loading="fetching" @click="handlePublishThen">发布</el-button>
      </el-row>
    </el-dialog>
  </el-container>
</template>

<script>
import request from '@/utils/requestUtils'

export default {
  data() {
    let cols = [
      {
        field: 'name',
        label: '文件名',
        width: 40,
        formatter(row) {
          return row.name + (row.isDir ? '/' : '')
        }
      },
      {
        field: 'absolutePath',
        label: '绝对路径',
        width: 40,
        align: 'left',
        formatter(row) {
          return row.absolutePath
        }
      }
    ]
    let searchCols = cols.filter(col => col.searchable)

    return {
      // 字段
      cols: cols,
      searchCols: searchCols,

      // 查询参数
      requestParams: {},

      // 数据
      elements: [],

      // 多选 id
      selectedIds: [],

      // 加载
      fetching: false,
      deleting: false,

      workspaces: [],
      workspace: '',
      fetchingWorkspace: false,
      workspaceChooseShow: false
    }
  },
  mounted() {
    this.fetchPage()
  },
  methods: {
    fetchPage() {
      this.fetching = true
      request
        .get('/api/admin/geo-file', { params: this.requestParams })
        .then(result => {
          this.elements = result.data
          this.fetching = false
        })
        .catch(error => {
          this.fetching = false
        })
    },
    fetchClean() {
      this.fetching = true
      request
        .post('/api/admin/geo-file/clean', null, {
          params: { dirs: this.selectedIds }
        })
        .then(result => {
          this.fetching = false
          this.fetchPage()
          this.$message({
            message: '清理成功',
            type: 'success'
          })
        })
        .catch(error => {
          this.fetching = false
        })
    },
    fetchPublish() {
      this.fetching = true
      request
        .post('/api/admin/geo-file/publish', null, {
          params: { workspace: this.workspace, dirs: this.selectedIds }
        })
        .then(result => {
          this.fetching = false
          this.$message({
            message: '发布成功，请重载 GeoServer',
            type: 'success'
          })
        })
        .catch(error => {
          this.fetching = false
        })
    },
    fetchworkspace() {
      this.fetchingWorkspace = true
      request
        .get('/api/admin/geo-file/workspace')
        .then(result => {
          this.workspaces = result.data
          this.fetchingWorkspace = false
        })
        .catch(error => {
          this.fetchingWorkspace = false
        })
    },
    handleClean() {
      if (this.selectedIds.length <= 0) {
        return
      }
      this.$confirm(
        '本操作会递归修改文件夹和文件的名称为合适的格式，是否继续？',
        '请确认',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        this.fetchClean()
      })
    },
    handlePublish() {
      if (this.selectedIds.length <= 0) {
        return
      }
      this.workspaceChooseShow = true
      this.fetchworkspace()
    },
    handlePublishThen() {
      if (this.workspace) {
        this.fetchPublish()
        this.workspaceChooseShow = false
      } else {
        this.$message({
          message: '请选择工作区',
          type: 'warning'
        })
      }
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
    },
    rowClassName({ row, rowIndex }) {
      if (row.isDir) {
        return 'table-row-dir'
      } else {
        return 'table-row-file'
      }
    }
  }
}
</script>

<style scoped>
.workspace-row {
  margin-top: 20px;
}

.workspace-row:first-of-type {
  margin-top: 0;
}

.workspace-select {
  width: 100%;
}

.workspace-button-row {
  text-align: right;
}
</style>