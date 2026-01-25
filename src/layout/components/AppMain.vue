<template>
  <div class="app-main">
    <router-view></router-view>
  </div>
</template>

<script setup>
// 导入Vue相关
import { onMounted } from 'vue'

// 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style lang="scss" scoped>
.app-main {
  min-height: calc(100vh - 50px);
  width: 100%;
  position: relative;
  overflow: hidden;
  padding: 61px 20px 20px 20px;
  box-sizing: border-box;
  background-color: #f5f7fa;
}
</style>
