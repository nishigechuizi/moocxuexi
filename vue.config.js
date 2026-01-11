const { defineConfig } = require('@vue/cli-service')
const path = require('path')
function resolve(dir) {
  return path.join(__dirname, dir)
}
module.exports = defineConfig({
  css: {
    loaderOptions: {
      // 删除 scss 中的 modules 配置，移到 css 中
      css: {
        modules: {
          auto: (resourcePath) => resourcePath.includes('.module.'),
          localIdentName: '[name]__[local]___[hash:base64:5]'
        }
      }
    }
  },
  //webpack devServer提供了代理功能，该代理可以把所有请求到当前服务中的
  // 请求，转发（代理）到另外一个服务器上
  devServer: {
    proxy: {
      //当地址中包含/api时，触发代理机制
      '/api': {
        target: 'https://api.imooc-admin.lgdsunday.club', //代理目标地址
        changeOrigin: true //是否改变请求源头
        // pathRewrite: {
        //   '^/api': '' //重写路径：去掉路径中的/api
        // }
      }
    }
  },
  transpileDependencies: true,
  chainWebpack(config) {
    // 设置 svg-sprite-loader
    config.module.rule('svg').exclude.add(resolve('src/icons')).end()
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(resolve('src/icons'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: 'icon-[name]'
      })
      .end()
  },
  configureWebpack: {
    resolve: {
      fallback: {
        path: require.resolve('path-browserify')
      }
    }
  }
})
