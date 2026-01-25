// src/composables/usePagination.js
import { ref, computed, watch } from 'vue'

/**
 * 通用的分页 Hook
 * @param {Array} initialData - 初始数据
 * @param {Object} options - 配置选项
 * @returns {Object} - 分页相关的方法和状态
 */
export function usePagination(initialData = [], options = {}) {
  const {
    pageSize: initialPageSize = 10,
    filterFn = null,
    enableFrontendPagination = true // 是否启用前端分页
  } = options

  // 原始数据
  const rawData = ref(initialData)

  // 分页状态
  const currentPage = ref(1)
  const pageSize = ref(initialPageSize)
  const loading = ref(false)

  // 筛选条件
  const filters = ref({})

  // 计算筛选后的数据
  const filteredData = computed(() => {
    if (!filterFn || typeof filterFn !== 'function') {
      return rawData.value
    }

    return rawData.value.filter((item) => {
      for (const [key, value] of Object.entries(filters.value)) {
        // 如果筛选条件有值，但item中没有对应的key，或者不满足条件，则过滤掉
        if (value && !filterFn(item, key, value)) {
          return false
        }
      }
      return true
    })
  })
  //计算当前页面

  // 计算当前页的数据（前端分页）
  const currentPageData = computed(() => {
    if (!enableFrontendPagination) {
      return filteredData.value
    }

    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return filteredData.value.slice(start, end)
  })

  // 分页信息
  const total = computed(() => filteredData.value.length)
  const totalPages = computed(() => Math.ceil(total.value / pageSize.value))
  const startRecord = computed(() => {
    if (!enableFrontendPagination) {
      return (currentPage.value - 1) * pageSize.value + 1
    }
    return Math.min((currentPage.value - 1) * pageSize.value + 1, total.value)
  })

  const endRecord = computed(() => {
    if (!enableFrontendPagination) {
      return Math.min(currentPage.value * pageSize.value, total.value)
    }
    return Math.min(currentPage.value * pageSize.value, total.value)
  })

  // 是否有上一页
  const hasPrevious = computed(() => currentPage.value > 1)

  // 是否有下一页
  const hasNext = computed(() => currentPage.value < totalPages.value)

  // 设置筛选条件
  const setFilters = (newFilters) => {
    filters.value = { ...filters.value, ...newFilters }
    // 重置到第一页
    goToFirstPage()
  }

  // 清除筛选条件
  const clearFilters = () => {
    filters.value = {}
    goToFirstPage()
  }

  // 设置数据
  const setData = (newData) => {
    rawData.value = newData
    goToFirstPage()
  }

  // 添加数据
  const addData = (newItem) => {
    rawData.value.unshift(newItem)
    // 新增数据后保持在第一页
    goToFirstPage()
  }

  // 更新数据
  const updateData = (id, updates) => {
    const index = rawData.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      Object.assign(rawData.value[index], updates)
    }
  }

  // 删除数据
  const deleteData = (id) => {
    const index = rawData.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      rawData.value.splice(index, 1)
    }
  }

  // 分页导航方法
  const goToFirstPage = () => {
    currentPage.value = 1
  }

  const goToLastPage = () => {
    currentPage.value = totalPages.value
  }

  const goToPrevPage = () => {
    if (hasPrevious.value) {
      currentPage.value--
    }
  }

  const goToNextPage = () => {
    if (hasNext.value) {
      currentPage.value++
    }
  }

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
    }
  }

  // 改变每页显示条数
  const changePageSize = (size) => {
    pageSize.value = size
    goToFirstPage()
  }

  // 获取分页参数（用于API请求）
  const getPaginationParams = () => {
    return {
      page: currentPage.value,
      pageSize: pageSize.value,
      ...filters.value
    }
  }

  // 监听分页变化
  watch([currentPage, pageSize], () => {
    // 这里可以触发数据加载或其他操作
    // 例如：如果是后端分页，可以在这里触发API调用
  })

  return {
    // 状态
    currentPage,
    pageSize,
    loading,
    currentPageData,
    total,
    totalPages,
    startRecord,
    endRecord,
    hasPrevious,
    hasNext,

    // 操作方法
    setFilters,
    clearFilters,
    setData,
    addData,
    updateData,
    deleteData,

    // 分页导航
    goToFirstPage,
    goToLastPage,
    goToPrevPage,
    goToNextPage,
    goToPage,
    changePageSize,

    // 工具方法
    getPaginationParams,

    // 原始引用（谨慎使用）
    rawData: rawData,
    filteredData
  }
}
