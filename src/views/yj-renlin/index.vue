<template>
  <div class="performance-claim-container">
    <!-- 面包屑导航 -->
    <div class="breadcrumb">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item>我的桌面</el-breadcrumb-item>
        <el-breadcrumb-item>业绩认领</el-breadcrumb-item>
        <el-breadcrumb-item>存款卡（一本通）认领</el-breadcrumb-item>
      </el-breadcrumb>
      <div class="current-date">{{ currentDate }}</div>
    </div>

    <!-- 查询区域 -->
    <el-card class="query-card">
      <div class="query-form">
        <div class="form-row">
          <div class="form-item">
            <label>客户姓名</label>
            <el-input
              v-model="queryForm.customerName"
              placeholder="请输入客户姓名"
              clearable
              :size="isMobile ? 'small' : 'default'"
            />
          </div>
          <div class="form-item">
            <label>身份证号码</label>
            <el-input
              v-model="queryForm.idCard"
              placeholder="请输入身份证号码"
              clearable
              :size="isMobile ? 'small' : 'default'"
            />
          </div>
          <div class="form-item">
            <label>所属机构</label>
            <el-select
              v-model="queryForm.organization"
              placeholder="请选择所属机构"
              clearable
              :size="isMobile ? 'small' : 'default'"
            >
              <el-option label="总行营业部" value="head" />
              <el-option label="城东支行" value="east" />
              <el-option label="城西支行" value="west" />
              <el-option label="城南支行" value="south" />
              <el-option label="城北支行" value="north" />
            </el-select>
          </div>
          <div class="form-item">
            <label>认领状态</label>
            <el-select
              v-model="queryForm.claimStatus"
              placeholder="请选择认领状态"
              clearable
              :size="isMobile ? 'small' : 'default'"
            >
              <el-option label="未认领" value="unclaimed" />
              <el-option label="已认领" value="claimed" />
              <el-option label="审核中" value="reviewing" />
              <el-option label="已通过" value="approved" />
            </el-select>
          </div>
        </div>

        <div class="form-buttons">
          <el-button
            type="primary"
            @click="handleQuery"
            :size="isMobile ? 'small' : 'default'"
          >
            <el-icon><Search /></el-icon>
            查询
          </el-button>
          <el-button
            @click="handleReset"
            :size="isMobile ? 'small' : 'default'"
          >
            <el-icon><Refresh /></el-icon>
            重置
          </el-button>
          <el-button
            type="success"
            @click="showClaimDialog = true"
            :size="isMobile ? 'small' : 'default'"
          >
            <el-icon><Plus /></el-icon>
            认领
          </el-button>
          <el-button
            type="info"
            @click="goToClaimRecords"
            :size="isMobile ? 'small' : 'default'"
          >
            <el-icon><Document /></el-icon>
            认领记录
          </el-button>
        </div>
      </div>
    </el-card>

    <!-- 数据表格区域 -->
    <el-card class="data-card">
      <!-- PC端表格 -->
      <div class="pc-table">
        <el-table
          :data="currentPageData"
          style="width: 100%"
          v-loading="loading"
          @selection-change="handleSelectionChange"
          :size="isMobile ? 'small' : 'default'"
          stripe
        >
          <el-table-column type="selection" width="50" />
          <el-table-column prop="customerName" label="客户姓名" width="120">
            <template #default="{ row }">
              <span v-if="row.customerName">{{ row.customerName }}</span>
              <span v-else class="null-value">未录入</span>
            </template>
          </el-table-column>
          <el-table-column prop="idCard" label="身份证号码" width="180" />
          <el-table-column prop="organization" label="所属机构" width="130" />
          <el-table-column prop="balance" label="余额(元)" width="130">
            <template #default="{ row }">
              <span class="balance-value">{{
                formatCurrency(row.balance)
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="yearAvgRatio"
            label="年日均分配比例"
            width="150"
          >
            <template #default="{ row }">
              <div class="ratio-cell">
                <el-progress
                  :percentage="row.yearAvgRatio"
                  :show-text="false"
                  :stroke-width="8"
                  :color="getRatioColor(row.yearAvgRatio)"
                />
                <span class="ratio-text">{{ row.yearAvgRatio }}%</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="openDate" label="开户日期" width="120" />
          <el-table-column prop="claimStatus" label="认领状态" width="100">
            <template #default="{ row }">
              <el-tag
                :type="getStatusType(row.claimStatus)"
                :size="isMobile ? 'small' : 'default'"
              >
                {{ getStatusText(row.claimStatus) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="180" fixed="right">
            <template #default="{ row }">
              <div class="action-buttons">
                <el-button
                  v-if="row.claimStatus === 'unclaimed'"
                  type="primary"
                  :size="isMobile ? 'small' : 'default'"
                  @click="handleClaim(row)"
                >
                  认领
                </el-button>
                <el-button
                  v-else
                  type="info"
                  :size="isMobile ? 'small' : 'default'"
                  disabled
                >
                  已认领
                </el-button>
                <el-button
                  type="warning"
                  :size="isMobile ? 'small' : 'default'"
                  @click="handleViewDetail(row)"
                >
                  详情
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 移动端卡片列表 -->
      <div class="mobile-list">
        <div v-for="item in currentPageData" :key="item.id" class="mobile-card">
          <div class="card-header">
            <div class="customer-info">
              <span class="customer-name">{{
                item.customerName || '未录入'
              }}</span>
              <el-tag :type="getStatusType(item.claimStatus)" size="small">
                {{ getStatusText(item.claimStatus) }}
              </el-tag>
            </div>
            <span class="id-card">{{ formatIdCard(item.idCard) }}</span>
          </div>

          <div class="card-content">
            <div class="info-row">
              <span class="info-label">所属机构:</span>
              <span class="info-value">{{
                getOrganizationText(item.organization)
              }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">账户余额:</span>
              <span class="info-value balance">{{
                formatCurrency(item.balance)
              }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">分配比例:</span>
              <div class="ratio-container">
                <el-progress
                  :percentage="item.yearAvgRatio"
                  :show-text="false"
                  :stroke-width="6"
                  :color="getRatioColor(item.yearAvgRatio)"
                  style="flex: 1"
                />
                <span class="ratio-text">{{ item.yearAvgRatio }}%</span>
              </div>
            </div>
            <div class="info-row">
              <span class="info-label">开户日期:</span>
              <span class="info-value">{{ item.openDate }}</span>
            </div>
          </div>

          <div class="card-actions">
            <el-button
              v-if="item.claimStatus === 'unclaimed'"
              type="primary"
              size="small"
              @click="handleClaim(item)"
            >
              认领
            </el-button>
            <el-button v-else type="info" size="small" disabled>
              已认领
            </el-button>
            <el-button
              type="warning"
              size="small"
              @click="handleViewDetail(item)"
            >
              详情
            </el-button>
          </div>
        </div>
      </div>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 30, 50]"
          :small="isMobile"
          :background="true"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />

        <div class="page-info">
          显示第 {{ startRecord }} 到 {{ endRecord }} 条记录，总共
          {{ total }} 条记录
        </div>
      </div>
    </el-card>

    <!-- 批量操作工具栏 -->
    <div v-if="selectedRows.length > 0" class="batch-toolbar">
      <div class="batch-info">已选择 {{ selectedRows.length }} 项</div>
      <div class="batch-actions">
        <el-button type="primary" size="small" @click="handleBatchClaim">
          <el-icon><Check /></el-icon>
          批量认领
        </el-button>
        <el-button size="small" @click="clearSelection">
          <el-icon><Close /></el-icon>
          取消选择
        </el-button>
      </div>
    </div>

    <!-- 认领对话框 -->
    <el-dialog
      v-model="showClaimDialog"
      :title="claimForm.id ? '编辑认领信息' : '存款卡认领'"
      :width="isMobile ? '90%' : '600px'"
      :fullscreen="isMobile && claimForm.id"
    >
      <div class="claim-form">
        <el-form
          :model="claimForm"
          label-width="100px"
          :size="isMobile ? 'small' : 'default'"
        >
          <el-form-item label="客户姓名" required>
            <el-input
              v-model="claimForm.customerName"
              placeholder="请输入客户姓名"
            />
          </el-form-item>
          <el-form-item label="身份证号码" required>
            <el-input
              v-model="claimForm.idCard"
              placeholder="请输入身份证号码"
            />
          </el-form-item>
          <el-form-item label="存款卡号" required>
            <el-input
              v-model="claimForm.cardNumber"
              placeholder="请输入存款卡号"
            />
          </el-form-item>
          <el-form-item label="所属机构">
            <el-select
              v-model="claimForm.organization"
              placeholder="请选择所属机构"
            >
              <el-option label="总行营业部" value="head" />
              <el-option label="城东支行" value="east" />
              <el-option label="城西支行" value="west" />
              <el-option label="城南支行" value="south" />
              <el-option label="城北支行" value="north" />
            </el-select>
          </el-form-item>
          <el-form-item label="认领说明">
            <el-input
              v-model="claimForm.remark"
              type="textarea"
              :rows="3"
              placeholder="请输入认领说明（选填）"
            />
          </el-form-item>
        </el-form>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button
            @click="showClaimDialog = false"
            :size="isMobile ? 'small' : 'default'"
            >取消</el-button
          >
          <el-button
            type="primary"
            @click="handleSubmitClaim"
            :size="isMobile ? 'small' : 'default'"
          >
            {{ claimForm.id ? '更新' : '确认认领' }}
          </el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 客户详情对话框 -->
    <el-dialog
      v-model="showDetailDialog"
      title="客户详情"
      :width="isMobile ? '90%' : '700px'"
      :fullscreen="isMobile"
    >
      <div v-if="currentDetail" class="customer-detail">
        <div class="detail-section">
          <h3 class="section-title">基本信息</h3>
          <el-descriptions :column="isMobile ? 1 : 2" border size="small">
            <el-descriptions-item label="客户姓名">
              {{ currentDetail.customerName || '未录入' }}
            </el-descriptions-item>
            <el-descriptions-item label="身份证号码">
              {{ currentDetail.idCard }}
            </el-descriptions-item>
            <el-descriptions-item label="所属机构">
              {{ getOrganizationText(currentDetail.organization) }}
            </el-descriptions-item>
            <el-descriptions-item label="开户日期">
              {{ currentDetail.openDate }}
            </el-descriptions-item>
            <el-descriptions-item label="认领状态">
              <el-tag
                :type="getStatusType(currentDetail.claimStatus)"
                size="small"
              >
                {{ getStatusText(currentDetail.claimStatus) }}
              </el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="detail-section">
          <h3 class="section-title">账户信息</h3>
          <el-descriptions :column="isMobile ? 1 : 2" border size="small">
            <el-descriptions-item label="账户余额">
              <span class="detail-balance">{{
                formatCurrency(currentDetail.balance)
              }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="年日均分配比例">
              <div class="detail-ratio">
                <el-progress
                  :percentage="currentDetail.yearAvgRatio"
                  :color="getRatioColor(currentDetail.yearAvgRatio)"
                  :stroke-width="10"
                />
                <span class="ratio-value"
                  >{{ currentDetail.yearAvgRatio }}%</span
                >
              </div>
            </el-descriptions-item>
            <el-descriptions-item
              label="最近交易日期"
              v-if="currentDetail.lastTransactionDate"
            >
              {{ currentDetail.lastTransactionDate }}
            </el-descriptions-item>
            <el-descriptions-item
              label="账户等级"
              v-if="currentDetail.accountLevel"
            >
              {{ currentDetail.accountLevel }}
            </el-descriptions-item>
          </el-descriptions>
        </div>

        <div v-if="currentDetail.remark" class="detail-section">
          <h3 class="section-title">备注信息</h3>
          <div class="remark-content">
            {{ currentDetail.remark }}
          </div>
        </div>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button
            @click="showDetailDialog = false"
            :size="isMobile ? 'small' : 'default'"
            >关闭</el-button
          >
          <el-button
            v-if="currentDetail && currentDetail.claimStatus === 'unclaimed'"
            type="primary"
            :size="isMobile ? 'small' : 'default'"
            @click="handleClaim(currentDetail)"
          >
            立即认领
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Search,
  Refresh,
  Plus,
  Document,
  Check,
  Close
} from '@element-plus/icons-vue'

// 响应式判断
const isMobile = ref(window.innerWidth < 768)

// 查询表单
const queryForm = ref({
  customerName: '',
  idCard: '',
  organization: '',
  claimStatus: ''
})

// 表格数据 - 全部原始数据
const allTableData = ref([
  {
    id: 1,
    customerName: '张三',
    idCard: '330302199001011234',
    organization: 'head',
    balance: 125000.5,
    yearAvgRatio: 75,
    openDate: '2023-05-10',
    claimStatus: 'claimed',
    lastTransactionDate: '2024-01-15',
    accountLevel: 'VIP',
    remark: '重要客户'
  },
  {
    id: 2,
    customerName: null,
    idCard: '330302198512121212',
    organization: 'east',
    balance: 85000.0,
    yearAvgRatio: 60,
    openDate: '2023-08-22',
    claimStatus: 'unclaimed'
  },
  {
    id: 3,
    customerName: '李四',
    idCard: '330302199510101010',
    organization: 'south',
    balance: 256000.8,
    yearAvgRatio: 90,
    openDate: '2022-11-15',
    claimStatus: 'approved',
    lastTransactionDate: '2024-01-20',
    accountLevel: '钻石VIP'
  },
  {
    id: 4,
    customerName: null,
    idCard: '330302198003032222',
    organization: 'west',
    balance: 45200.0,
    yearAvgRatio: 45,
    openDate: '2024-01-05',
    claimStatus: 'unclaimed'
  },
  {
    id: 5,
    customerName: '王五',
    idCard: '330302197706063333',
    organization: 'head',
    balance: 178000.3,
    yearAvgRatio: 80,
    openDate: '2023-09-18',
    claimStatus: 'reviewing',
    lastTransactionDate: '2024-01-18'
  },
  {
    id: 6,
    customerName: null,
    idCard: '330302199812124444',
    organization: 'north',
    balance: 32000.0,
    yearAvgRatio: 55,
    openDate: '2024-02-20',
    claimStatus: 'unclaimed'
  },
  {
    id: 7,
    customerName: '赵六',
    idCard: '330302198808085555',
    organization: 'east',
    balance: 95000.0,
    yearAvgRatio: 70,
    openDate: '2023-12-01',
    claimStatus: 'claimed',
    accountLevel: '黄金VIP'
  },
  {
    id: 8,
    customerName: null,
    idCard: '330302199303036666',
    organization: 'south',
    balance: 12500.0,
    yearAvgRatio: 30,
    openDate: '2024-03-10',
    claimStatus: 'unclaimed'
  },
  {
    id: 9,
    customerName: '孙七',
    idCard: '330302197212127777',
    organization: 'head',
    balance: 312000.0,
    yearAvgRatio: 95,
    openDate: '2022-06-25',
    claimStatus: 'approved',
    lastTransactionDate: '2024-01-22',
    accountLevel: '钻石VIP',
    remark: '企业主客户'
  },
  {
    id: 10,
    customerName: null,
    idCard: '330302199909098888',
    organization: 'west',
    balance: 28000.5,
    yearAvgRatio: 50,
    openDate: '2024-01-30',
    claimStatus: 'unclaimed'
  },
  {
    id: 11,
    customerName: null,
    idCard: '330302199909098888',
    organization: 'west',
    balance: 28000.5,
    yearAvgRatio: 50,
    openDate: '2024-01-30',
    claimStatus: 'unclaimed'
  },
  {
    id: 12,
    customerName: null,
    idCard: '330302199909098888',
    organization: 'west',
    balance: 28000.5,
    yearAvgRatio: 50,
    openDate: '2024-01-30',
    claimStatus: 'unclaimed'
  },
  {
    id: 13,
    customerName: null,
    idCard: '330302199909098888',
    organization: 'west',
    balance: 28000.5,
    yearAvgRatio: 50,
    openDate: '2024-01-30',
    claimStatus: 'unclaimed'
  },
  {
    id: 14,
    customerName: null,
    idCard: '330302199909098888',
    organization: 'west',
    balance: 28000.5,
    yearAvgRatio: 50,
    openDate: '2024-01-30',
    claimStatus: 'unclaimed'
  }
])

// 实际显示的表格数据（查询过滤后的数据）
const tableData = ref([])

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const loading = ref(false)
const selectedRows = ref([])

// 对话框
const showClaimDialog = ref(false)
const showDetailDialog = ref(false)
const currentDetail = ref(null)
const claimForm = ref({
  id: null,
  customerName: '',
  idCard: '',
  cardNumber: '',
  organization: '',
  remark: ''
})

// 当前日期
const currentDate = ref('')

// 初始化数据
const initData = () => {
  tableData.value = [...allTableData.value]
  total.value = tableData.value.length
  currentPage.value = 1 // 重置到第一页
}

// 计算属性：当前页的数据
const currentPageData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return tableData.value.slice(start, end)
})

// 计算分页属性
const startRecord = computed(() =>
  Math.min((currentPage.value - 1) * pageSize.value + 1, total.value)
)
const endRecord = computed(() =>
  Math.min(currentPage.value * pageSize.value, total.value)
)

// 查询数据
const performQuery = () => {
  loading.value = true

  // 模拟查询延迟
  setTimeout(() => {
    try {
      // 过滤数据
      const filtered = allTableData.value.filter((item) => {
        // 按客户姓名筛选（支持模糊匹配）
        if (queryForm.value.customerName) {
          const searchName = queryForm.value.customerName.toLowerCase().trim()
          const itemName = item.customerName
            ? item.customerName.toLowerCase().trim()
            : ''
          if (searchName && !itemName.includes(searchName)) {
            return false
          }
        }

        // 按身份证筛选（支持模糊匹配）
        if (
          queryForm.value.idCard &&
          !item.idCard.includes(queryForm.value.idCard)
        ) {
          return false
        }

        // 按机构筛选
        if (
          queryForm.value.organization &&
          item.organization !== queryForm.value.organization
        ) {
          return false
        }

        // 按认领状态筛选
        if (
          queryForm.value.claimStatus &&
          item.claimStatus !== queryForm.value.claimStatus
        ) {
          return false
        }

        return true
      })

      // 更新表格数据
      tableData.value = filtered
      total.value = filtered.length

      // 重置到第一页
      currentPage.value = 1

      // 显示查询结果
      if (
        queryForm.value.customerName ||
        queryForm.value.idCard ||
        queryForm.value.organization ||
        queryForm.value.claimStatus
      ) {
        ElMessage.success(`查询成功，找到 ${filtered.length} 条记录`)
      }
    } catch (error) {
      console.error('查询出错:', error)
      ElMessage.error('查询失败，请稍后重试')
    } finally {
      loading.value = false
    }
  }, 500)
}

// 事件处理
const handleQuery = () => {
  performQuery()
}

const handleReset = () => {
  queryForm.value = {
    customerName: '',
    idCard: '',
    organization: '',
    claimStatus: ''
  }
  initData()
  ElMessage.info('已重置查询条件')
}

const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1 // 页数改变时回到第一页
}

const handleCurrentChange = (page) => {
  currentPage.value = page
  // 这里可以添加滚动到顶部等操作
  if (isMobile.value) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// 格式化货币
const formatCurrency = (value) => {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2
  }).format(value)
}

// 格式化身份证
const formatIdCard = (idCard) => {
  if (!idCard || idCard.length < 15) return idCard
  return idCard.substring(0, 6) + '****' + idCard.substring(idCard.length - 4)
}

// 获取机构文本
const getOrganizationText = (value) => {
  const orgMap = {
    head: '总行营业部',
    east: '城东支行',
    west: '城西支行',
    south: '城南支行',
    north: '城北支行'
  }
  return orgMap[value] || value
}

// 获取状态类型
const getStatusType = (status) => {
  const types = {
    unclaimed: 'info',
    claimed: 'primary',
    reviewing: 'warning',
    approved: 'success'
  }
  return types[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const texts = {
    unclaimed: '未认领',
    claimed: '已认领',
    reviewing: '审核中',
    approved: '已通过'
  }
  return texts[status] || '未知'
}

// 获取比例颜色
const getRatioColor = (ratio) => {
  if (ratio >= 80) return '#67c23a'
  if (ratio >= 60) return '#409eff'
  if (ratio >= 40) return '#e6a23c'
  return '#f56c6c'
}

const handleClaim = (row) => {
  ElMessageBox.confirm(
    `确定要认领客户 ${row.customerName || row.idCard} 的存款账户吗？`,
    '确认认领',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(() => {
      // 更新认领状态
      row.claimStatus = 'claimed'
      // 重新查询以更新显示
      performQuery()
      ElMessage.success('认领成功')
    })
    .catch(() => {
      // 取消操作
    })
}

const handleBatchClaim = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要认领的客户')
    return
  }

  ElMessageBox.confirm(
    `确定要批量认领 ${selectedRows.value.length} 个客户吗？`,
    '批量认领',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(() => {
      selectedRows.value.forEach((row) => {
        row.claimStatus = 'claimed'
      })
      ElMessage.success(`成功认领 ${selectedRows.value.length} 个客户`)
      selectedRows.value = []
      // 重新查询以更新显示
      performQuery()
    })
    .catch(() => {
      // 取消操作
    })
}

const clearSelection = () => {
  selectedRows.value = []
}

const handleSubmitClaim = () => {
  if (
    !claimForm.value.customerName ||
    !claimForm.value.idCard ||
    !claimForm.value.cardNumber
  ) {
    ElMessage.warning('请填写必填项')
    return
  }

  // 模拟提交
  showClaimDialog.value = false
  ElMessage.success(
    claimForm.value.id ? '认领信息已更新' : '认领申请已提交，请等待审核'
  )

  // 如果是新增，添加到表格
  if (!claimForm.value.id) {
    const newId = allTableData.value.length + 1
    allTableData.value.unshift({
      id: newId,
      customerName: claimForm.value.customerName,
      idCard: claimForm.value.idCard,
      organization: claimForm.value.organization || 'head',
      balance: Math.floor(Math.random() * 300000) + 10000,
      yearAvgRatio: Math.floor(Math.random() * 40) + 50,
      openDate: new Date().toISOString().split('T')[0],
      claimStatus: 'claimed'
    })

    // 重新查询以更新显示
    performQuery()
  }

  claimForm.value = {
    id: null,
    customerName: '',
    idCard: '',
    cardNumber: '',
    organization: '',
    remark: ''
  }
}

const handleViewDetail = (row) => {
  currentDetail.value = row
  showDetailDialog.value = true
}

const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

const loadTableData = () => {
  loading.value = true
  // 模拟加载延迟
  setTimeout(() => {
    initData()
    loading.value = false
  }, 300)
}

const goToClaimRecords = () => {
  ElMessage.info('跳转到认领记录页面')
  // 这里可以触发路由跳转
  // router.push('/claim-records')
}

// 响应窗口大小变化
const handleResize = () => {
  isMobile.value = window.innerWidth < 768
}

// 生命周期
onMounted(() => {
  // 设置当前日期
  const now = new Date()
  currentDate.value = `${now.getFullYear()}/${
    now.getMonth() + 1
  }/${now.getDate()}`

  // 监听窗口大小变化
  window.addEventListener('resize', handleResize)

  // 初始加载数据
  loadTableData()
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
/* 样式部分保持不变，使用原来的样式代码 */
.performance-claim-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: calc(100vh - 40px);
}

/* 面包屑 */
.breadcrumb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.current-date {
  color: #909399;
  font-size: 14px;
}

/* 查询卡片 */
.query-card {
  margin-bottom: 20px;
}

.query-form {
  padding: 16px 0;
}

.form-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 20px;
}

.form-item {
  flex: 1;
  min-width: 200px;
}

.form-item label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  color: #606266;
  font-weight: 500;
}

.form-buttons {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

/* 数据卡片 */
.data-card {
  min-height: 400px;
  margin-bottom: 80px; /* 为批量工具栏留出空间 */
}

/* 表格样式 */
.pc-table {
  display: block;
}

.mobile-list {
  display: none;
}

.null-value {
  color: #c0c4cc;
  font-style: italic;
}

.balance-value {
  font-weight: 600;
  color: #1e3c72;
}

.ratio-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ratio-text {
  min-width: 40px;
  text-align: right;
  font-size: 12px;
  color: #606266;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

/* 移动端卡片样式 */
.mobile-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid #e4e7ed;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.customer-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.customer-name {
  font-weight: 600;
  font-size: 16px;
}

.id-card {
  font-size: 12px;
  color: #909399;
}

.card-content {
  margin-bottom: 16px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 14px;
}

.info-label {
  color: #909399;
  min-width: 80px;
}

.info-value {
  color: #606266;
  text-align: right;
  flex: 1;
}

.info-value.balance {
  font-weight: 600;
  color: #1e3c72;
}

.ratio-container {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

/* 分页样式 */
.pagination-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.page-info {
  text-align: center;
  color: #909399;
  font-size: 14px;
}

/* 批量操作工具栏 */
.batch-toolbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #409eff;
  color: white;
  padding: 12px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.batch-info {
  font-weight: 500;
}

.batch-actions {
  display: flex;
  gap: 10px;
}

/* 对话框样式 */
.claim-form {
  padding: 20px 0;
}

.customer-detail {
  max-height: 60vh;
  overflow-y: auto;
}

.detail-section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #303133;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.detail-balance {
  font-weight: 600;
  color: #1e3c72;
}

.detail-ratio {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ratio-value {
  min-width: 40px;
  font-size: 14px;
  color: #606266;
}

.remark-content {
  background: #f5f7fa;
  padding: 16px;
  border-radius: 6px;
  border-left: 4px solid #409eff;
  font-size: 14px;
  line-height: 1.6;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .performance-claim-container {
    padding: 12px;
  }

  .breadcrumb {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .form-row {
    flex-direction: column;
    gap: 12px;
  }

  .form-item {
    min-width: 100%;
  }

  .form-buttons {
    flex-wrap: wrap;
  }

  .pc-table {
    display: none;
  }

  .mobile-list {
    display: block;
  }

  .pagination-container :deep(.el-pagination) {
    justify-content: center;
  }

  .pagination-container :deep(.el-pagination__sizes) {
    display: none;
  }

  .pagination-container :deep(.el-pagination__jump) {
    display: none;
  }

  .batch-toolbar {
    padding: 10px 16px;
  }
}

@media (min-width: 769px) and (max-width: 1200px) {
  .form-item {
    min-width: 180px;
  }
}

/* 全局滚动条优化 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
