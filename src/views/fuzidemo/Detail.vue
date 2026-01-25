<template>
  <div class="detail-page">
    <!-- 复用Index组件，它会根据路由参数自动显示对应节点的子项 -->
    <Index />
  </div>
</template>

<script setup>
import Index from './Index.vue'
</script>

<style scoped>
.detail-page {
  background-color: #f5f7fa;
  min-height: 100vh;
}
</style>
