//1.导入所有的图标
//2.完成对于SvgIcon的全局注册
import SvgIcon from '@/components/SvgIcon/index.vue'

const svgRequire = require.context('./svg', false, /\.svg$/)
//该函数提供三个属性，通过keys（）方法获得所有图标
//遍历所有图标并注册
// console.log(svgRequire.keys())
svgRequire.keys().forEach((svgIcon) => {
  svgRequire(svgIcon)
})
export default app => {
  app.component('svg-icon', SvgIcon)
}