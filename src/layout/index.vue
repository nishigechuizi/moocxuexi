<template>
  <div
    class="app-wrapper"
    :class="[$store.getters.sidebarOpened ? 'openSidebar' : 'hideSidebar']"
  >
    <!-- 左侧menu -->
    <sidebar
      class="sidebar-container"
      :style="{ background: variables.menuBg }"
    ></sidebar>
    <div class="main-container">
      <!-- 顶部navbar -->
      <div class="fixed-header">
        <navbar></navbar>
      </div>
      <!-- 主要内容区 -->
      <app-main></app-main>
    </div>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar/index.vue'
import AppMain from './components/AppMain.vue'
import variables from '@/styles/variables.module.scss'
// 导入Vue相关
import { onMounted } from 'vue'

// 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style lang="scss" scoped>
@import '~@/styles/mixin.scss';
@import '~@/styles/variables.module.scss';

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;
  font-size: 16px;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$sideBarWidth});
  // width: calc(100%-#{$hideSideBarWidth});
  transition: width 0.28s;
}
.hideSidebar .fixed-header {
  width: calc(100% - #{$hideSideBarWidth});
}
// :deep(.el-sub-menu) {
//   .el-sub-menu__title {
//     &:hover {
//       background-color: #2a7b8e;
//     }
//   }
// }
</style>
