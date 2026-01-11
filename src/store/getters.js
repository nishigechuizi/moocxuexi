//快捷访问
import variables from '@/styles/variables.module.scss'

const getters = {
  token: (state) => state.user.token,
  cssVar: (state) => variables,
  /**
   * true  表示用户信息已存在
   */
  hadUserInfo: (state) => {
    return JSON.stringify(state.user.userInfo) !== '{}'
  },
  userInfo: (state) => state.user.userInfo,
  sidebarOpened: (state) => state.app.sidebarOpened
}

export default getters
