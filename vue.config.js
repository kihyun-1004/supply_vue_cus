const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave : false,
  devServer: {
    port: 9090, // 원하는 포트 번호로 변경
  },
})
module.exports = {
 
};