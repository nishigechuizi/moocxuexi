<template>
  <!-- element-icon -->
  <!-- <i v-if="icon.includes('el-icon')" class="sub-el-icon" :class="icon"></i> -->
  <!-- 非elmment-icon -->
  <!-- <svg v-else :icon="icon"></svg> -->
  <el-icon v-if="icon">
    <component :is="icon" />
  </el-icon>
  <!-- 文本 -->
  <span>{{ title }}</span>
</template>

<script setup>
// 导入Vue相关
import { defineProps } from 'vue'
defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  }
})
</script>

<style lang="scss" scoped></style>
