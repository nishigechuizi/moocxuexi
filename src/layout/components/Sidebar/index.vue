<template>
  <div class="">
    <!-- <h1>占位</h1> -->
    <div>
      <img style="width: 210px" src="../../../assets/标准色.png" />
    </div>
    <el-scrollbar>
      <sidebar-menu></sidebar-menu>
    </el-scrollbar>
  </div>
</template>

<script setup>
// 导入Vue相关
import { onMounted } from 'vue'
import SidebarMenu from './SidebarMenu.vue'

// 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style lang="scss" scoped></style>
