<template>
  <el-pagination
    background
    :current-page="current + 1"
    :page-sizes="sizes"
    :page-size="size"
    :total="total"
    :layout="layout"
    @size-change="handlePageSizeChange"
    @current-change="handlePageNumberChange"
  />
</template>

<script>
export default {
  name: 'EntityPagination',
  props: {
    sizes: {
      type: Array,
      default() {
        return [10, 20, 50, 100]
      }
    },
    total: {
      type: Number,
      default: 0
    },
    current: {
      type: Number,
      default: 0
    },
    layout: {
      type: String,
      default: 'total, sizes, prev, pager, next, jumper'
    }
  },
  mounted() {
    this.$emit('resize', this.size)
  },
  data() {
    let defaultSize = this.sizes[0]
    return {
      size: defaultSize,
      defaultSize: defaultSize
    }
  },
  methods: {
    handlePageSizeChange(size) {
      this.size = size
      this.$emit('resize', size)
    },
    handlePageNumberChange(number) {
      this.$emit('change', number - 1)
    }
  }
}
</script>