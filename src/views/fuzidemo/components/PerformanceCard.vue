<template>
  <el-card
    class="performance-card"
    shadow="hover"
    :body-style="{ padding: '20px' }"
    @click="handleClick"
  >
    <div class="card-content">
      <div class="card-header">
        <div class="title-section">
          <h4 class="card-title">{{ data.name }}</h4>
          <div class="level-badge">L{{ level + 1 }}</div>
        </div>
        <el-tag :type="getScoreType(data.score)" class="score-tag">
          {{ data.score }}分
        </el-tag>
      </div>

      <div class="card-body">
        <div class="info-row">
          <span class="label">权重：</span>
          <span class="value weight">{{ data.weight }}</span>
        </div>

        <div v-if="data.comment" class="info-row">
          <span class="label">评语：</span>
          <span class="value comment">{{ data.comment }}</span>
        </div>

        <div v-if="data.target" class="info-row">
          <span class="label">目标：</span>
          <span class="value target">{{ data.target }}</span>
        </div>

        <div v-if="data.actual" class="info-row">
          <span class="label">完成：</span>
          <span class="value actual">{{ data.actual }}</span>
        </div>

        <div v-if="data.description" class="info-row">
          <span class="label">描述：</span>
          <span class="value description">{{ data.description }}</span>
        </div>
      </div>

      <div class="card-footer">
        <div class="children-count" v-if="hasChildren">
          <i class="el-icon-folder-opened"></i>
          <span>包含 {{ data.children.length }} 个子项</span>
        </div>
        <div v-else class="no-children">
          <i class="el-icon-document"></i>
          <span>无子项</span>
        </div>

        <el-button
          v-if="hasChildren"
          type="primary"
          size="small"
          class="view-btn"
          @click.stop="handleClick"
        >
          查看明细
          <i class="el-icon-arrow-right"></i>
        </el-button>
        <el-button
          v-else
          type="info"
          size="small"
          plain
          class="detail-btn"
          @click.stop="showDetail"
        >
          查看详情
        </el-button>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { computed, defineEmits, defineProps } from 'vue'

// 定义props
const props = defineProps({
  data: {
    type: Object,
    required: true
  },
  level: {
    type: Number,
    default: 0
  }
})

// 定义emits
const emit = defineEmits(['click', 'detail'])

// 计算属性
const hasChildren = computed(() => {
  return props.data.children && props.data.children.length > 0
})

// 方法
const getScoreType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'warning'
  return 'danger'
}

const handleClick = () => {
  emit('click', props.data)
}

const showDetail = () => {
  emit('detail', props.data)
}
</script>

<style scoped>
.performance-card {
  cursor: pointer;
  transition: all 0.3s ease;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #ebeef5;
}

.performance-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-color: #409eff;
}

.card-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.title-section {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-title {
  margin: 0;
  color: #303133;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.level-badge {
  background-color: #ecf5ff;
  color: #409eff;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 500;
}

.score-tag {
  font-weight: bold;
  font-size: 14px;
  min-width: 60px;
  justify-content: center;
}

.card-body {
  flex: 1;
  margin-bottom: 16px;
}

.info-row {
  display: flex;
  margin-bottom: 8px;
  line-height: 1.4;
}

.info-row:last-child {
  margin-bottom: 0;
}

.label {
  color: #606266;
  font-size: 13px;
  min-width: 50px;
  flex-shrink: 0;
}

.value {
  color: #303133;
  font-size: 13px;
  word-break: break-word;
  flex: 1;
}

.weight {
  color: #e6a23c;
  font-weight: 500;
}

.comment {
  color: #409eff;
  background-color: #f0f7ff;
  padding: 2px 6px;
  border-radius: 4px;
  display: inline-block;
}

.target {
  color: #67c23a;
}

.actual {
  color: #f56c6c;
  font-weight: 500;
}

.description {
  color: #909399;
  font-style: italic;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
  margin-top: auto;
}

.children-count,
.no-children {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #909399;
}

.children-count {
  color: #409eff;
}

.view-btn {
  padding: 6px 12px;
  font-size: 12px;
}

.detail-btn {
  padding: 6px 12px;
  font-size: 12px;
}
</style>
