import router from '@/router'
import store from './store'

//白名单
const whiteList = ['/login']
/**
 * 路由前置守卫
 * @param to 要到哪里去
 * @param from 你从哪里来
 * @param next 是否要去
 */
router.beforeEach(async (to, from, next) => {
  if (store.getters.token) {
    // 1.用户已登录，不允许进入login
    if (to.path === '/login') {
      next('/') //去首页
    } else {
      //判断用户资料是否存在，如不存在，则获取用户信息
      if (!store.getters.hadUserInfo) {
        await store.dispatch('user/getUserInfo')
      }
      next() //放行
    }
  } else {
    //2.用户未登录，只允许进入login
    if (whiteList.indexOf(to.path) > -1) {
      next() //放行
    } else {
      next('/login') //去登录页
    }
  }
})
