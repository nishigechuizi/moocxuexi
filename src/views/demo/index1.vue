<template>
  <div class="dashboard-container">
    <!-- 顶部导航栏 - 使用登录界面渐变 -->
    <div class="top-header">
      <div class="header-left">
        <div class="logo-area">
          <div class="logo-icon">🐉</div>
          <div class="logo-text">
            <div class="bank-name">龙泉农商银行</div>
            <div class="system-name">绩效管理系统</div>
          </div>
        </div>
      </div>

      <div class="header-right">
        <el-icon class="header-icon"><Search /></el-icon>
        <el-icon class="header-icon"><FullScreen /></el-icon>
        <el-icon class="header-icon"><Bell /></el-icon>
        <div class="user-info">
          <el-avatar
            :size="32"
            src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png"
          />
          <span class="user-name">管理员</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
      </div>
    </div>

    <div class="main-content">
      <!-- 左侧菜单栏 - 使用深蓝绿色背景 -->
      <div class="sidebar">
        <el-menu
          default-active="1"
          class="sidebar-menu"
          background-color="#1a6b7a"
          text-color="#ffffff"
          active-text-color="#0cecb7"
        >
          <el-menu-item index="1">
            <el-icon><Odometer /></el-icon>
            <span>绩效看板</span>
          </el-menu-item>

          <el-menu-item index="2">
            <el-icon><User /></el-icon>
            <span>员工管理</span>
          </el-menu-item>

          <el-sub-menu index="3">
            <template #title>
              <el-icon><Setting /></el-icon>
              <span>绩效设置</span>
            </template>
            <el-menu-item index="3-1">考核指标</el-menu-item>
            <el-menu-item index="3-2">考核周期</el-menu-item>
            <el-menu-item index="3-3">权重设置</el-menu-item>
          </el-sub-menu>

          <el-menu-item index="4">
            <el-icon><Document /></el-icon>
            <span>考核任务</span>
          </el-menu-item>

          <el-menu-item index="5">
            <el-icon><PieChart /></el-icon>
            <span>统计分析</span>
          </el-menu-item>

          <el-menu-item index="6">
            <el-icon><DataAnalysis /></el-icon>
            <span>数据报表</span>
          </el-menu-item>

          <el-menu-item index="7">
            <el-icon><Setting /></el-icon>
            <span>系统设置</span>
          </el-menu-item>
        </el-menu>
      </div>

      <!-- 主内容区 -->
      <div class="content">
        <div class="content-header">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item>绩效看板</el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <div class="stats-cards">
          <el-card shadow="hover" class="stat-card">
            <div class="stat-content">
              <div
                class="stat-icon"
                style="background: linear-gradient(135deg, #4bb3a9, #5bc2c7)"
              >
                <el-icon><User /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">1,248</div>
                <div class="stat-label">员工总数</div>
              </div>
            </div>
          </el-card>

          <el-card shadow="hover" class="stat-card">
            <div class="stat-content">
              <div
                class="stat-icon"
                style="background: linear-gradient(135deg, #1a6b7a, #2a7b8e)"
              >
                <el-icon><TrendCharts /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">86.5</div>
                <div class="stat-label">平均绩效分</div>
              </div>
            </div>
          </el-card>

          <el-card shadow="hover" class="stat-card">
            <div class="stat-content">
              <div
                class="stat-icon"
                style="background: linear-gradient(135deg, #0cecb7, #1af5c1)"
              >
                <el-icon><Medal /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">156</div>
                <div class="stat-label">优秀员工</div>
              </div>
            </div>
          </el-card>
        </div>

        <el-card class="main-card">
          <template #header>
            <div class="card-header">
              <span>近期绩效评估</span>
              <el-button type="primary" :icon="Plus">新增评估</el-button>
            </div>
          </template>

          <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="name" label="员工姓名" width="120" />
            <el-table-column prop="department" label="部门" width="120" />
            <el-table-column prop="score" label="绩效分数" width="120">
              <template #default="scope">
                <el-tag
                  :type="
                    scope.row.score >= 90
                      ? 'success'
                      : scope.row.score >= 80
                      ? 'warning'
                      : 'danger'
                  "
                >
                  {{ scope.row.score }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="level" label="绩效等级" width="120">
              <template #default="scope">
                <el-tag :type="getLevelType(scope.row.level)">
                  {{ scope.row.level }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="date" label="评估日期" width="120" />
            <el-table-column label="操作" width="150">
              <template #default>
                <el-button type="primary" link>查看</el-button>
                <el-button type="primary" link>编辑</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  Search,
  FullScreen,
  Bell,
  ArrowDown,
  Odometer,
  User,
  Setting,
  Document,
  PieChart,
  DataAnalysis,
  TrendCharts,
  Medal,
  Plus
} from '@element-plus/icons-vue'

const tableData = ref([
  {
    name: '张三',
    department: '信贷部',
    score: 92,
    level: '优秀',
    date: '2023-10-15'
  },
  {
    name: '李四',
    department: '存款部',
    score: 85,
    level: '良好',
    date: '2023-10-16'
  },
  {
    name: '王五',
    department: '风险部',
    score: 88,
    level: '良好',
    date: '2023-10-16'
  },
  {
    name: '赵六',
    department: '信贷部',
    score: 95,
    level: '优秀',
    date: '2023-10-17'
  }
])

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
// 应用新的颜色变量
.dashboard-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
}

// 顶部导航栏 - 使用登录界面渐变
.top-header {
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

.logo-area {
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

.bank-name {
  font-size: 18px;
  font-weight: bold;
}

.system-name {
  font-size: 12px;
  opacity: 0.9;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-icon {
  font-size: 20px;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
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

.user-name {
  font-weight: 500;
}

// 主体内容
.main-content {
  display: flex;
  flex: 1;
  overflow: hidden;
}

// 侧边栏 - 使用深蓝绿色背景
.sidebar {
  width: 240px;
  background-color: #1a6b7a;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.1);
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
      background-color: #2a7b8e;
      color: #0cecb7;
    }

    &:hover {
      background-color: #2a7b8e;
    }
  }

  :deep(.el-sub-menu) {
    .el-sub-menu__title {
      margin: 4px 8px;
      border-radius: 6px;
      height: 44px;

      &:hover {
        background-color: #2a7b8e;
      }
    }
  }

  :deep(.el-sub-menu .el-menu-item) {
    background-color: #4bb3a9;
    margin: 2px 8px 2px 0;
    padding-left: 50px !important;

    &:hover {
      background-color: #5bc2c7;
    }

    &.is-active {
      background-color: #5bc2c7;
      color: #0cecb7;
    }
  }
}

// 主内容区
.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f7fa;
}

.content-header {
  margin-bottom: 20px;
}

// 统计卡片
.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  :deep(.el-card__body) {
    padding: 20px;
  }
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

// 主卡片
.main-card {
  :deep(.el-card__header) {
    padding: 16px 20px;
  }

  :deep(.el-card__body) {
    padding: 20px;
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  color: #303133;
}

// 按钮样式
:deep(.el-button--primary) {
  background: linear-gradient(to right, #1a6b7a, #4bb3a9);
  border: none;

  &:hover {
    background: linear-gradient(to right, #155a68, #3a9c92);
  }
}

// 响应式设计
@media (max-width: 768px) {
  .sidebar {
    width: 60px;
  }

  .logo-text {
    display: none;
  }

  .stats-cards {
    grid-template-columns: 1fr;
  }
}
</style>
