<template>
  <div class="hamburger-container" @click="toggleClick">
    <el-icon class="hamburger">
      <component :is="icon" />
    </el-icon>
  </div>
</template>

<script setup>
// 导入Vue相关
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const toggleClick = () => {
  store.commit('app/triggerSidebarOpened')
}
const icon = computed(() => {
  return store.getters.sidebarOpened ? 'Expand' : 'Fold'
})
// 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style lang="scss" scoped>
.hamburger-container {
  padding: 0 16px;
  .hamburger {
    display: inline-block;
    vertical-align: middle;
    width: 20px;
    height: 20px;
  }
}
</style>
