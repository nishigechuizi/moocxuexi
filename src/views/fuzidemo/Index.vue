<template>
  <div class="performance-container">
    <div class="page-header">
      <h3>绩效评估系统</h3>
      <p class="page-description">点击任意卡片查看其详细评估内容</p>
    </div>

    <el-breadcrumb
      separator="/"
      class="breadcrumb"
      v-if="breadcrumbs.length > 0"
    >
      <el-breadcrumb-item
        v-for="(item, index) in breadcrumbs"
        :key="item.id"
        :to="getBreadcrumbRoute(item, index)"
      >
        {{ item.name }}
      </el-breadcrumb-item>
    </el-breadcrumb>

    <div v-if="loading" class="loading-container">
      <el-skeleton :rows="6" animated />
    </div>

    <div v-else class="card-grid">
      <PerformanceCard
        v-for="item in performanceList"
        :key="item.id"
        :data="item"
        :level="currentLevel"
        @click="handleCardClick"
        @detail="showDetail"
      />

      <div v-if="performanceList.length === 0" class="empty-container">
        <el-empty description="暂无数据" />
      </div>
    </div>

    <!-- 详情弹窗 -->
    <el-dialog
      v-model="detailVisible"
      :title="currentDetail?.name || '详情'"
      width="500px"
    >
      <div v-if="currentDetail" class="detail-content">
        <div class="detail-item">
          <span class="label">名称：</span>
          <span class="value">{{ currentDetail.name }}</span>
        </div>
        <div class="detail-item">
          <span class="label">得分：</span>
          <el-tag :type="getScoreType(currentDetail.score)">
            {{ currentDetail.score }}分
          </el-tag>
        </div>
        <div class="detail-item">
          <span class="label">权重：</span>
          <span class="value">{{ currentDetail.weight }}</span>
        </div>
        <div v-if="currentDetail.comment" class="detail-item">
          <span class="label">评语：</span>
          <span class="value">{{ currentDetail.comment }}</span>
        </div>
        <div v-if="currentDetail.target" class="detail-item">
          <span class="label">目标值：</span>
          <span class="value">{{ currentDetail.target }}</span>
        </div>
        <div v-if="currentDetail.actual" class="detail-item">
          <span class="label">完成值：</span>
          <span class="value">{{ currentDetail.actual }}</span>
        </div>
        <div v-if="currentDetail.description" class="detail-item">
          <span class="label">描述：</span>
          <span class="value">{{ currentDetail.description }}</span>
        </div>
      </div>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
// import { ElMessage } from 'element-plus'
import {
  performanceData,
  getChildrenById,
  getNodePath
} from './utils/performanceData'
import PerformanceCard from './components/PerformanceCard.vue'

// 路由相关
const router = useRouter()
const route = useRoute()

// 响应式数据
const allData = performanceData
const currentId = ref('root')
const loading = ref(false)
const breadcrumbs = ref([])
const detailVisible = ref(false)
const currentDetail = ref(null)

// 计算属性
const performanceList = computed(() => {
  return getChildrenById(allData, currentId.value)
})

const currentLevel = computed(() => {
  return currentId.value === 'root' ? 0 : getNodeLevel(currentId.value)
})

// 方法
const getNodeLevel = (id) => {
  if (id === 'root') return 0
  const path = getNodePath(allData, id)
  return path.length - 1
}

const updateBreadcrumbs = () => {
  breadcrumbs.value = getNodePath(allData, currentId.value)
}

const getBreadcrumbRoute = (item, index) => {
  if (index === breadcrumbs.value.length - 1) {
    return null // 当前页面不可点击
  }
  if (item.id === 'root') {
    return {
      name: 'PerformanceList',
      params: {}
    }
  }
  return {
    name: 'PerformanceDetail',
    params: { id: item.id }
  }
}

const getScoreType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'warning'
  return 'danger'
}

const handleCardClick = (item) => {
  if (item.children && item.children.length > 0) {
    // 有子项，跳转到详情页
    router.push({
      name: 'PerformanceDetail',
      params: { id: item.id }
    })
  } else {
    // 没有子项，显示详细信息弹窗
    currentDetail.value = item
    detailVisible.value = true
  }
}

const showDetail = (item) => {
  currentDetail.value = item
  detailVisible.value = true
}

// 监听路由参数变化
watch(
  () => route.params.id,
  (newId) => {
    currentId.value = newId || 'root'
    updateBreadcrumbs()
  },
  { immediate: true }
)

// 生命周期
onMounted(() => {
  updateBreadcrumbs()
})
</script>

<style scoped>
.performance-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
  min-height: calc(100vh - 60px);
  background-color: #f5f7fa;
}

.page-header {
  margin-bottom: 30px;
  text-align: center;
}

.page-header h3 {
  font-size: 24px;
  color: #303133;
  margin-bottom: 8px;
}

.page-description {
  color: #909399;
  font-size: 14px;
}

.breadcrumb {
  margin-bottom: 20px;
  background: white;
  padding: 12px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.loading-container {
  padding: 40px;
  background: white;
  border-radius: 8px;
  min-height: 300px;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  animation: fadeIn 0.5s ease-in;
}

.empty-container {
  grid-column: 1 / -1;
  background: white;
  border-radius: 8px;
  padding: 40px;
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-item {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.detail-item .label {
  width: 80px;
  color: #606266;
  font-weight: 500;
}

.detail-item .value {
  flex: 1;
  color: #303133;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 面包屑悬停效果 */
:deep(.el-breadcrumb__inner:hover) {
  border: 1px solid #67c23a !important;
  border-radius: 4px;
  padding: 2px 8px;
  background-color: rgba(103, 194, 58, 0.1);
  transition: all 0.3s ease;
}

/* 针对面包屑的移动端优化样式 */
.breadcrumb {
  margin-bottom: 20px;
  background: white;
  padding: 12px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  /* 移动端优化：允许水平滚动 */
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  -webkit-overflow-scrolling: touch; /* iOS 平滑滚动 */
  scrollbar-width: none; /* Firefox 隐藏滚动条 */
  -ms-overflow-style: none; /* IE 和 Edge 隐藏滚动条 */
}

/* 隐藏滚动条 - Chrome, Safari, Opera */
.breadcrumb::-webkit-scrollbar {
  display: none;
  height: 0;
}

/* 面包屑项调整 */
.breadcrumb :deep(.el-breadcrumb__item) {
  display: inline-block; /* 确保不换行 */
  margin-right: 4px;
  vertical-align: middle;
}

.breadcrumb :deep(.el-breadcrumb__separator) {
  margin: 0 8px;
  color: #c0c4cc;
  font-weight: normal;
}

/* 面包屑文本优化 */
.breadcrumb :deep(.el-breadcrumb__inner) {
  display: inline-block;
  max-width: 100px; /* 限制单个面包屑的最大宽度 */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: middle;
  transition: all 0.2s ease;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
}

/* 面包屑悬停效果 */
.breadcrumb :deep(.el-breadcrumb__inner:hover) {
  border: 1px solid #67c23a;
  background-color: rgba(103, 194, 58, 0.1);
  padding: 1px 5px; /* 调整内边距以保持整体大小 */
  transition: all 0.3s ease;
}

/* 当前页面（不可点击）的面包屑样式 */
.breadcrumb :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
  color: #303133;
  font-weight: 500;
  cursor: default;
  max-width: 120px; /* 当前项可以稍宽一些 */
  border: none;
  background: transparent;
}

.breadcrumb :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner:hover) {
  border: none;
  background: transparent;
  color: #303133;
}

/* 移动端响应式调整 */
@media (max-width: 768px) {
  .performance-container {
    padding: 16px 12px;
  }

  .breadcrumb {
    padding: 10px 12px;
    margin-bottom: 20px; /* 增加底部间距 */
    border-radius: 8px;
  }

  .breadcrumb :deep(.el-breadcrumb__inner) {
    max-width: 80px; /* 移动端更窄 */
    font-size: 12px;
    padding: 1px 4px;
  }

  .breadcrumb :deep(.el-breadcrumb__separator) {
    margin: 0 4px;
    font-size: 10px;
  }

  .page-header {
    margin-bottom: 24px;
  }

  .page-header h3 {
    font-size: 20px;
    margin-bottom: 6px;
  }

  .page-description {
    font-size: 13px;
    line-height: 1.4;
  }

  /* 修复卡片重叠问题 - 重新设计布局 */
  .card-grid {
    display: flex;
    flex-direction: column;
    gap: 20px; /* 确保卡片之间有足够的间隔 */
  }

  .performance-card {
    width: 100%;
    background: white;
    border-radius: 12px;
    padding: 20px 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: 1px solid #ebeef5;
    margin-bottom: 0; /* 确保没有底部外边距影响 */
    box-sizing: border-box; /* 确保内边距和边框包含在宽度内 */
  }

  .performance-card:last-child {
    margin-bottom: 0; /* 最后一个卡片不需要底部外边距 */
  }

  .performance-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  }

  .card-header {
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;
  }

  .card-title {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
  }

  .level-badge {
    font-size: 10px;
    padding: 2px 8px;
    border-radius: 10px;
  }

  .score-tag {
    font-size: 12px;
    min-width: 50px;
    padding: 4px 8px;
  }

  .card-body {
    margin-bottom: 16px;
  }

  .info-row {
    margin-bottom: 10px; /* 增加行间距 */
    line-height: 1.5;
  }

  .info-row:last-child {
    margin-bottom: 0;
  }

  .label {
    min-width: 50px;
    font-size: 13px;
  }

  .value {
    font-size: 13px;
    line-height: 1.4;
  }

  .description {
    line-height: 1.4;
  }

  .card-footer {
    padding-top: 12px;
    border-top: 1px solid #f0f0f0;
  }

  .children-count,
  .no-children {
    font-size: 12px;
  }

  .view-btn,
  .detail-btn {
    padding: 6px 12px;
    font-size: 12px;
  }
}

/* 超小屏幕设备（手机） */
@media (max-width: 480px) {
  .performance-container {
    padding: 12px 8px;
  }

  .breadcrumb {
    padding: 8px 10px;
    margin-bottom: 16px;
  }

  .breadcrumb :deep(.el-breadcrumb__inner) {
    max-width: 60px;
    font-size: 11px;
  }

  .page-header h3 {
    font-size: 18px;
  }

  .page-description {
    font-size: 12px;
  }

  /* 进一步优化小屏幕卡片布局 */
  .card-grid {
    gap: 16px; /* 在超小屏幕上也保持足够间隔 */
  }

  .performance-card {
    padding: 16px 12px;
  }

  .card-title {
    font-size: 15px;
  }

  .card-header {
    margin-bottom: 14px;
  }

  .info-row {
    margin-bottom: 8px;
  }

  .label {
    min-width: 45px;
    font-size: 12px;
  }

  .value {
    font-size: 12px;
  }
}

/* 详情弹窗移动端优化 */
:deep(.el-dialog) {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
}

/* 弹窗头部优化 */
:deep(.el-dialog__header) {
  padding: 16px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  margin: 0;
  position: relative;
}

:deep(.el-dialog__title) {
  color: white;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-right: 30px; /* 为关闭按钮留出空间 */
}

/* 关闭按钮优化 - 确保在移动端容易点击 */
:deep(.el-dialog__headerbtn) {
  position: absolute;
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  z-index: 10;
}

:deep(.el-dialog__close) {
  color: white !important;
  font-size: 20px;
  font-weight: bold;
  opacity: 0.9;
}

:deep(.el-dialog__close:hover) {
  opacity: 1;
  transform: scale(1.1);
}

/* 弹窗内容区域优化 */
:deep(.el-dialog__body) {
  padding: 20px;
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  max-height: calc(90vh - 140px); /* 减去头部和底部高度 */
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-item .label {
  width: 80px;
  color: #606266;
  font-weight: 500;
  font-size: 14px;
  flex-shrink: 0;
}

.detail-item .value {
  flex: 1;
  color: #303133;
  font-size: 14px;
  word-break: break-word;
  line-height: 1.5;
}

/* 弹窗底部优化 */
:deep(.el-dialog__footer) {
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: center;
  background: #fafafa;
}

:deep(.el-dialog__footer .el-button) {
  min-width: 100px;
  padding: 10px 20px;
  border-radius: 6px;
  font-weight: 500;
}

/* 移动端响应式调整 - 弹窗 */
@media (max-width: 768px) {
  :deep(.el-dialog) {
    width: 90% !important;
    max-width: 90% !important;
    margin: 10px auto !important;
    max-height: 85vh;
  }

  :deep(.el-dialog__header) {
    padding: 14px 16px;
  }

  :deep(.el-dialog__title) {
    font-size: 16px;
    padding-right: 40px; /* 移动端关闭按钮更大 */
  }

  :deep(.el-dialog__headerbtn) {
    right: 12px;
    width: 32px; /* 移动端增大点击区域 */
    height: 32px;
  }

  :deep(.el-dialog__close) {
    font-size: 22px;
  }

  :deep(.el-dialog__body) {
    padding: 16px;
    max-height: calc(85vh - 130px);
  }

  .detail-item {
    padding: 6px 0;
  }

  .detail-item .label {
    width: 70px;
    font-size: 13px;
  }

  .detail-item .value {
    font-size: 13px;
  }

  :deep(.el-dialog__footer) {
    padding: 12px 16px;
  }

  :deep(.el-dialog__footer .el-button) {
    min-width: 80px;
    padding: 8px 16px;
    font-size: 13px;
  }
}

/* 超小屏幕设备（手机） - 弹窗 */
@media (max-width: 480px) {
  :deep(.el-dialog) {
    width: 95% !important;
    max-width: 95% !important;
    margin: 5px auto !important;
    max-height: 90vh;
  }

  :deep(.el-dialog__header) {
    padding: 12px 14px;
  }

  :deep(.el-dialog__title) {
    font-size: 15px;
    padding-right: 35px;
  }

  :deep(.el-dialog__headerbtn) {
    right: 10px;
    width: 30px;
    height: 30px;
  }

  :deep(.el-dialog__close) {
    font-size: 20px;
  }

  :deep(.el-dialog__body) {
    padding: 14px;
    max-height: calc(90vh - 120px);
  }

  .detail-content {
    gap: 8px;
  }

  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    padding: 8px 0;
  }

  .detail-item .label {
    width: 100%;
    margin-bottom: 4px;
    font-weight: 600;
  }

  .detail-item .value {
    width: 100%;
  }

  :deep(.el-dialog__footer) {
    padding: 10px 14px;
  }

  :deep(.el-dialog__footer .el-button) {
    width: 100%;
    margin: 0;
  }
}

/* 横屏模式优化 */
@media (max-width: 768px) and (orientation: landscape) {
  :deep(.el-dialog) {
    max-height: 80vh;
  }

  :deep(.el-dialog__body) {
    max-height: calc(80vh - 120px);
  }
}

/* 弹窗遮罩层优化 - 点击遮罩层也可以关闭 */
:deep(.el-overlay) {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
}

/* 添加滑动关闭提示（可选） */
@media (max-width: 768px) {
  :deep(.el-dialog) {
    position: relative;
  }

  /* 添加顶部滑动关闭提示 */
  :deep(.el-dialog)::before {
    content: '';
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 4px;
    background: rgba(0, 0, 0, 0.2);
    border-radius: 2px;
    z-index: 1;
  }
}
</style>
