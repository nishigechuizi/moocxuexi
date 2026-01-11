<template>
  <div class="dashboard-container">
    <!-- 顶部导航栏 -->
    <div class="dashboard-header">
      <div class="header-left">
        <div class="header-logo">
          <div class="logo-icon">🐉</div>
          <div class="logo-text">
            <div class="logo-title">龙泉农商银行</div>
            <div class="logo-subtitle">绩效管理系统</div>
          </div>
        </div>
      </div>

      <div class="header-right">
        <div class="user-info">
          <el-icon class="user-icon"><User /></el-icon>
          <span class="user-name">{{ userName }}</span>
          <el-icon class="arrow-icon"><ArrowDown /></el-icon>
        </div>
        <el-icon class="notification-icon"><Bell /></el-icon>
        <el-icon class="fullscreen-icon"><FullScreen /></el-icon>
      </div>
    </div>

    <div class="dashboard-main">
      <!-- 左侧菜单栏 -->
      <div class="dashboard-sidebar">
        <el-menu
          :default-active="activeMenu"
          class="sidebar-menu"
          @select="handleMenuSelect"
        >
          <el-menu-item index="dashboard">
            <el-icon><Odometer /></el-icon>
            <span>绩效看板</span>
          </el-menu-item>

          <el-menu-item index="target">
            <el-icon><Aim /></el-icon>
            <span>绩效目标</span>
          </el-menu-item>

          <el-menu-item index="assessment">
            <el-icon><Edit /></el-icon>
            <span>绩效评估</span>
          </el-menu-item>

          <el-menu-item index="report">
            <el-icon><Document /></el-icon>
            <span>绩效报告</span>
          </el-menu-item>

          <el-sub-menu index="management">
            <template #title>
              <el-icon><Setting /></el-icon>
              <span>管理配置</span>
            </template>
            <el-menu-item index="staff">员工管理</el-menu-item>
            <el-menu-item index="department">部门管理</el-menu-item>
            <el-menu-item index="indicator">指标管理</el-menu-item>
          </el-sub-menu>

          <el-menu-item index="statistics">
            <el-icon><PieChart /></el-icon>
            <span>统计分析</span>
          </el-menu-item>

          <el-menu-item index="system">
            <el-icon><Setting /></el-icon>
            <span>系统设置</span>
          </el-menu-item>
        </el-menu>
      </div>

      <!-- 主内容区 -->
      <div class="dashboard-content">
        <!-- 面包屑导航 -->
        <div class="content-header">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item>绩效系统</el-breadcrumb-item>
            <el-breadcrumb-item>绩效看板</el-breadcrumb-item>
          </el-breadcrumb>
          <div class="header-actions">
            <el-button type="primary" icon="Refresh">刷新</el-button>
            <el-button icon="Download">导出</el-button>
          </div>
        </div>

        <!-- 统计卡片 -->
        <div class="stats-cards">
          <el-card class="stat-card">
            <div class="card-content">
              <div
                class="card-icon"
                style="background: linear-gradient(135deg, #5bc2c7, #2a7b8e)"
              >
                <el-icon><User /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">员工总数</div>
                <div class="card-value">1,248</div>
                <div class="card-change">
                  <el-icon color="#67C23A"><Top /></el-icon>
                  <span style="color: #67c23a">+5.2%</span>
                  <span class="card-label">较上月</span>
                </div>
              </div>
            </div>
          </el-card>

          <el-card class="stat-card">
            <div class="card-content">
              <div
                class="card-icon"
                style="background: linear-gradient(135deg, #ff9a9e, #fad0c4)"
              >
                <el-icon><TrendCharts /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">平均绩效分</div>
                <div class="card-value">86.5</div>
                <div class="card-change">
                  <el-icon color="#E6A23C"><Right /></el-icon>
                  <span style="color: #e6a23c">+0.3%</span>
                  <span class="card-label">较上月</span>
                </div>
              </div>
            </div>
          </el-card>

          <el-card class="stat-card">
            <div class="card-content">
              <div
                class="card-icon"
                style="background: linear-gradient(135deg, #a18cd1, #fbc2eb)"
              >
                <el-icon><Medal /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">优秀员工</div>
                <div class="card-value">156</div>
                <div class="card-change">
                  <el-icon color="#67C23A"><Top /></el-icon>
                  <span style="color: #67c23a">+12.8%</span>
                  <span class="card-label">较上月</span>
                </div>
              </div>
            </div>
          </el-card>

          <el-card class="stat-card">
            <div class="card-content">
              <div
                class="card-icon"
                style="background: linear-gradient(135deg, #ffecd2, #fcb69f)"
              >
                <el-icon><Clock /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">评估完成率</div>
                <div class="card-value">92.3%</div>
                <div class="card-change">
                  <el-icon color="#67C23A"><Top /></el-icon>
                  <span style="color: #67c23a">+3.1%</span>
                  <span class="card-label">较上月</span>
                </div>
              </div>
            </div>
          </el-card>
        </div>

        <!-- 图表区域 -->
        <div class="chart-section">
          <el-card class="chart-card">
            <template #header>
              <div class="chart-header">
                <div class="chart-title">绩效趋势分析</div>
                <div class="chart-actions">
                  <el-radio-group v-model="timeRange" size="small">
                    <el-radio-button label="week">本周</el-radio-button>
                    <el-radio-button label="month">本月</el-radio-button>
                    <el-radio-button label="quarter">本季</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
            </template>
            <div class="chart-container">
              <!-- 这里应该放置echarts图表 -->
              <div class="chart-placeholder">
                <div class="placeholder-text">绩效趋势图表区域</div>
                <div class="placeholder-desc">
                  显示各部门/个人绩效分数变化趋势
                </div>
              </div>
            </div>
          </el-card>

          <el-card class="chart-card">
            <template #header>
              <div class="chart-header">
                <div class="chart-title">部门绩效分布</div>
                <div class="chart-actions">
                  <el-select
                    v-model="selectedDept"
                    size="small"
                    placeholder="选择部门"
                  >
                    <el-option label="全部部门" value="all"></el-option>
                    <el-option label="信贷部" value="credit"></el-option>
                    <el-option label="存款部" value="deposit"></el-option>
                    <el-option label="风险部" value="risk"></el-option>
                  </el-select>
                </div>
              </div>
            </template>
            <div class="chart-container">
              <!-- 这里应该放置饼图/环形图 -->
              <div class="chart-placeholder">
                <div class="placeholder-text">绩效分布图表区域</div>
                <div class="placeholder-desc">
                  显示不同部门/岗位的绩效分布情况
                </div>
              </div>
            </div>
          </el-card>
        </div>

        <!-- 数据表格 -->
        <el-card class="table-card">
          <template #header>
            <div class="table-header">
              <div class="table-title">近期绩效评估</div>
              <div class="table-actions">
                <el-input
                  v-model="searchKeyword"
                  placeholder="搜索员工姓名/部门"
                  style="width: 200px; margin-right: 10px"
                  size="small"
                  clearable
                >
                  <template #prefix>
                    <el-icon><Search /></el-icon>
                  </template>
                </el-input>
                <el-button type="primary" size="small" icon="Plus"
                  >新增评估</el-button
                >
              </div>
            </div>
          </template>

          <el-table :data="performanceData" style="width: 100%">
            <el-table-column prop="name" label="员工姓名" width="120" />
            <el-table-column prop="department" label="部门" width="120" />
            <el-table-column prop="position" label="岗位" width="120" />
            <el-table-column prop="score" label="绩效分数" width="100">
              <template #default="scope">
                <el-tag :type="getScoreType(scope.row.score)">
                  {{ scope.row.score }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="level" label="绩效等级" width="100">
              <template #default="scope">
                <el-tag :type="getLevelType(scope.row.level)">
                  {{ scope.row.level }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="assessor" label="评估人" width="120" />
            <el-table-column prop="date" label="评估日期" width="120" />
            <el-table-column label="操作" width="150">
              <template #default>
                <el-button type="primary" link>查看</el-button>
                <el-button type="primary" link>编辑</el-button>
                <el-button type="danger" link>删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="table-footer">
            <el-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :page-sizes="[10, 20, 30, 40]"
              :total="total"
              layout="total, sizes, prev, pager, next, jumper"
            />
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  User,
  ArrowDown,
  Bell,
  FullScreen,
  Odometer,
  Aim,
  Edit,
  Document,
  Setting,
  PieChart,
  Search,
  Top,
  Right,
  Medal,
  Clock,
  TrendCharts
} from '@element-plus/icons-vue'

// 状态管理
const activeMenu = ref('dashboard')
const userName = ref('超级管理员')
const timeRange = ref('month')
const selectedDept = ref('all')
const searchKeyword = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(100)

// 绩效数据
const performanceData = ref([
  {
    name: '张三',
    department: '信贷部',
    position: '客户经理',
    score: 92,
    level: '优秀',
    assessor: '李经理',
    date: '2023-10-15'
  },
  {
    name: '李四',
    department: '存款部',
    position: '柜员',
    score: 85,
    level: '良好',
    assessor: '王主任',
    date: '2023-10-16'
  },
  {
    name: '王五',
    department: '风险部',
    position: '风险控制',
    score: 88,
    level: '良好',
    assessor: '张总监',
    date: '2023-10-16'
  },
  {
    name: '赵六',
    department: '信贷部',
    position: '信贷审批',
    score: 95,
    level: '优秀',
    assessor: '李经理',
    date: '2023-10-17'
  },
  {
    name: '钱七',
    department: '存款部',
    position: '大堂经理',
    score: 78,
    level: '合格',
    assessor: '王主任',
    date: '2023-10-17'
  }
])

// 方法
const handleMenuSelect = (index) => {
  activeMenu.value = index
  console.log('选择菜单:', index)
}

const getScoreType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'warning'
  return 'danger'
}

const getLevelType = (level) => {
  switch (level) {
    case '优秀':
      return 'success'
    case '良好':
      return 'warning'
    case '合格':
      return ''
    default:
      return 'danger'
  }
}
</script>

<style lang="scss" scoped>
.dashboard-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
}

/* 顶部导航栏 */
.dashboard-header {
  height: 60px;
  background: linear-gradient(135deg, #1a6b7a 0%, #4bb3a9 100%);
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 24px;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-title {
  font-size: 18px;
  font-weight: bold;
}

.logo-subtitle {
  font-size: 12px;
  opacity: 0.9;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 6px;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
}

.user-icon {
  font-size: 18px;
}

.user-name {
  font-weight: 500;
}

.arrow-icon {
  font-size: 12px;
}

.notification-icon,
.fullscreen-icon {
  font-size: 20px;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
}

/* 主体区域 */
.dashboard-main {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 左侧菜单栏 */
.dashboard-sidebar {
  width: 240px;
  background-color: white;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.05);
  overflow-y: auto;
}

.sidebar-menu {
  border-right: none;
  height: 100%;

  :deep(.el-menu-item) {
    margin: 4px 8px;
    border-radius: 6px;
    height: 44px;

    &.is-active {
      background: linear-gradient(135deg, #1a6b7a, #4bb3a9);
      color: white;
    }

    &:hover {
      background-color: #f5f7fa;
    }
  }

  :deep(.el-sub-menu) {
    .el-sub-menu__title {
      margin: 4px 8px;
      border-radius: 6px;
      height: 44px;

      &:hover {
        background-color: #f5f7fa;
      }
    }
  }
}

/* 主内容区 */
.dashboard-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f7fa;
}

/* 内容头部 */
.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-actions {
  display: flex;
  gap: 10px;
}

/* 统计卡片 */
.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  :deep(.el-card__body) {
    padding: 20px;
  }
}

.card-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}

.card-info {
  flex: 1;
}

.card-title {
  font-size: 14px;
  color: #909399;
  margin-bottom: 4px;
}

.card-value {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
  margin-bottom: 4px;
}

.card-change {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}

.card-label {
  color: #909399;
  margin-left: 4px;
}

/* 图表区域 */
.chart-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.chart-card {
  :deep(.el-card__header) {
    padding: 16px 20px;
  }

  :deep(.el-card__body) {
    padding: 20px;
  }
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-title {
  font-size: 16px;
  font-weight: bold;
  color: #303133;
}

.chart-container {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f9f9f9;
  border-radius: 8px;
}

.chart-placeholder {
  text-align: center;
  color: #909399;
}

.placeholder-text {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
}

.placeholder-desc {
  font-size: 14px;
  color: #c0c4cc;
}

/* 表格区域 */
.table-card {
  :deep(.el-card__header) {
    padding: 16px 20px;
  }

  :deep(.el-card__body) {
    padding: 20px;
  }
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.table-title {
  font-size: 16px;
  font-weight: bold;
  color: #303133;
}

.table-footer {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .chart-section {
    grid-template-columns: 1fr;
  }

  .dashboard-sidebar {
    width: 60px;
  }

  .logo-text {
    display: none;
  }

  .user-name {
    display: none;
  }
}
</style>
