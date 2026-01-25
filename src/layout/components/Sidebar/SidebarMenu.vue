<template>
  <el-menu
    :collapse="!$store.getters.sidebarOpened"
    :unique-opened="true"
    :background-color="$store.getters.cssVar.menuBg"
    :text-color="$store.getters.cssVar.menuText"
    :active-text-color="$store.getters.cssVar.menuActiveText"
    router
    :default-active="activeMenu"
  >
    <!-- 子集 menu 菜单 -->
    <!-- <el-sub-menu index="1">
      <template #title>
        <el-icon><Menu /></el-icon>
        <span>导航一</span>
      </template>
      <el-menu-item index="1-1">选项1</el-menu-item>
      <el-menu-item index="1-2">选项2</el-menu-item>
    </el-sub-menu>
    <el-menu-item index="4">
      <el-icon><Menu /></el-icon>
      <template #title>导航四</template>
    </el-menu-item> -->
    <SidebarItem v-for="route in routes" :key="route.path" :route="route">
    </SidebarItem>
  </el-menu>
</template>

<script setup>
// 导入Vue相关
import { onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { filterRouters, generateMenus } from '@/utils/route'
import SidebarItem from './SidebarItem.vue'
// import { useStore } from 'vuex'
// const store = useStore()
const route = useRoute()
const activeMenu = computed(() => {
  const { path } = route
  return path
})
const router = useRouter()
const routes = computed(() => {
  const filterRoutes = filterRouters(router.getRoutes())
  return generateMenus(filterRoutes)
})
console.log(JSON.stringify(routes.value))
// 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style lang="scss" scoped>
:deep(.el-sub-menu) {
  .el-sub-menu__title {
    &:hover {
      background-color: #2a7b8e;
    }
  }
}
:deep(.el-menu-item:hover) {
  background-color: #2a7b8e;
}
</style>
