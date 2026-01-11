<template>
  <div class="login-page">
    <!-- 背景装饰元素 -->
    <div class="bg-decoration bg-circle1"></div>
    <div class="bg-decoration bg-circle2"></div>

    <div class="login-container">
      <!-- 左侧区域 -->
      <div class="login-left">
        <div class="bank-logo">
          <!-- <div class="bank-title">龙泉农商银行</div>
          <div class="bank-subtitle">龙泉人民自己的银行</div> -->
          <img style="width: 95%; height: 95%" src="../../assets/标准色.png" />
        </div>

        <div class="bank-slogan">龙泉人民 自己的银行！</div>

        <div class="dragon-container">
          <div class="dragon-placeholder">
            <!-- 这里可以放置龙形象图片 -->
            <!-- 龙形象徽标 -->
            <img style="width: 65%; height: 80%" src="../../assets/3.png" />
          </div>
        </div>
      </div>

      <!-- 右侧区域 -->
      <div class="login-right">
        <div class="login-header">
          <div class="right-slogan">知你我 见真心</div>
        </div>

        <h1 class="system-title">绩效系统</h1>

        <div class="login-form">
          <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules">
            <div class="form-group">
              <label class="form-label">用户名</label>
              <el-form-item prop="username" class="input-with-icon">
                <el-input
                  placeholder="请输入用户名"
                  name="username"
                  type="text"
                  v-model="loginForm.username"
                >
                  <template #prefix>
                    <el-icon class="el-input__icon">
                      <User />
                    </el-icon>
                  </template>
                </el-input>
              </el-form-item>
            </div>

            <div class="form-group">
              <label class="form-label">密码</label>
              <el-form-item prop="password" class="input-with-icon">
                <el-input
                  placeholder="请输入密码"
                  name="password"
                  :type="passwordType"
                  v-model="loginForm.password"
                >
                  <template #prefix>
                    <el-icon class="el-input__icon">
                      <Lock />
                    </el-icon>
                  </template>
                  <template #suffix>
                    <el-icon
                      class="el-input__icon"
                      @click="onChangePwdType"
                      style="cursor: pointer"
                    >
                      <Hide v-if="isPasswordVisible" />
                      <View v-else />
                    </el-icon>
                  </template>
                </el-input>
              </el-form-item>
            </div>

            <el-button
              type="primary"
              class="login-btn"
              @click="handlerLogin"
              :loading="loading"
              >登录</el-button
            >

            <div class="tips">请使用分配的绩效系统账号登录</div>

            <div class="footer-line"></div>

            <div class="footer-info">
              <p>© 2023 龙泉农商银行 版权所有</p>
              <p>如有问题，请联系信息科技部</p>
            </div>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { User, Lock, Hide, View } from '@element-plus/icons-vue'

// 密码验证函数
const validatePassword = () => {
  return (rule, value, callback) => {
    if (!value) {
      callback(new Error('请输入密码'))
    } else if (value.length < 6) {
      callback(new Error('密码长度不能少于6位'))
    } else {
      callback()
    }
  }
}

const loginForm = ref({
  username: 'super-admin',
  password: '123456'
})

// 验证规则
const loginRules = ref({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    {
      required: true,
      trigger: 'blur',
      validator: validatePassword()
    }
  ]
})

// 处理密码框文本显示
const passwordType = ref('password')
const isPasswordVisible = ref(true)
const onChangePwdType = () => {
  passwordType.value = passwordType.value === 'password' ? 'text' : 'password'
  isPasswordVisible.value = !isPasswordVisible.value
}

// 处理登录
const loading = ref(false)
const store = useStore()
const loginFormRef = ref(null)
const handlerLogin = () => {
  //1.进行表单校验
  loginFormRef.value.validate((valid) => {
    if (!valid) return
    //2.触发登录动作
    loading.value = true
    store
      .dispatch('user/login', loginForm.value)
      .then(() => {
        //3.根据结果进行跳转
        loading.value = false
        // window.location.href = '/'
      })
      .catch(() => {
        loading.value = false
      })
  })
  //2.触发登录动作
  //3.根据结果进行跳转
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #1a6b7a 0%, #4bb3a9 50%, #1a6b7a 100%);
  padding: 20px;
  position: relative;
  overflow: hidden;
}

/* 背景装饰元素 */
.bg-decoration {
  position: absolute;
  opacity: 0.1;
}

.bg-circle1 {
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffffff, transparent 70%);
  top: -150px;
  right: -150px;
}

.bg-circle2 {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffffff, transparent 70%);
  bottom: -100px;
  left: -100px;
}

/* 登录容器 */
.login-container {
  width: 100%;
  max-width: 1000px;
  min-height: 600px;
  background-color: white;
  border-radius: 20px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  display: flex;
  overflow: hidden;
  z-index: 10;
}

/* 左侧信息区域 */
.login-left {
  flex: 1;
  background: linear-gradient(135deg, #1a6b7a 0%, #4bb3a9 100%);
  padding: 40px;
  color: white;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.bank-logo {
  display: flex;
  flex-direction: column;
  margin-bottom: 30px;
}

.bank-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 5px;
}

.bank-subtitle {
  font-size: 16px;
  opacity: 0.9;
  margin-bottom: 5px;
}

.bank-slogan {
  font-size: 20px;
  text-align: center;
  font-weight: bold;
  margin-top: 20px;
  margin-bottom: 20px;
}

.dragon-container {
  flex: 0.8;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.dragon-placeholder {
  width: 200px;
  height: 200px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-size: 16px;
}

/* 右侧登录区域 */
.login-right {
  flex: 1;
  padding: 50px 40px;
  display: flex;
  flex-direction: column;
}

.login-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.right-slogan {
  font-size: 18px;
  font-weight: bold;
  color: #1a6b7a;
}

.system-title {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  margin-bottom: 50px;
  text-align: center;
  position: relative;
}

.system-title::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 4px;
  background: linear-gradient(to right, #5bc2c7, #2a7b8e);
  border-radius: 2px;
}

.login-form {
  flex: 1;
}

.form-group {
  margin-bottom: 30px;
}

.form-label {
  display: block;
  font-size: 16px;
  color: #555;
  margin-bottom: 8px;
  font-weight: 500;
}

/* 输入框样式 */
:deep(.el-input) {
  width: 100%;
}

:deep(.el-input__inner) {
  border-radius: 8px;
  // border: 1px solid #ddd;
  padding: 12px 15px 12px 20px; /* 左侧内边距增加，为图标留出空间 */
  font-size: 16px;
  transition: all 0.3s;
  height: 48px;
}

:deep(.el-input__inner:focus) {
  border-color: #1a6b7a;
  box-shadow: 0 0 0 2px rgba(26, 107, 122, 0.2);
}

/* 图标容器样式 */
:deep(.el-input__prefix) {
  left: 10px;
  color: #889aa4;
}

:deep(.el-input__suffix) {
  right: 10px;
  color: #889aa4;
}

/* 密码框的特殊样式 - 右侧有眼睛图标时需要更多内边距 */
:deep(.el-form-item:has(.el-input__suffix) .el-input__inner) {
  padding-right: 40px;
}

.login-btn {
  width: 100%;
  background: linear-gradient(to right, #1a6b7a, #4bb3a9);
  border: none;
  color: white;
  padding: 15px;
  font-size: 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: bold;
  margin-top: 20px;
  height: 50px;
}

.login-btn:hover {
  background: linear-gradient(to right, #155a68, #3a9c92);
  box-shadow: 0 5px 15px rgba(26, 107, 122, 0.3);
}

.footer-info {
  margin-top: 30px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.footer-line {
  height: 1px;
  background-color: #eee;
  margin: 20px 0;
}

.tips {
  color: #1a6b7a;
  font-size: 16px;
  text-align: center;
  margin-top: 20px;
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-container {
    flex-direction: column;
    max-width: 500px;
  }

  .login-left {
    padding: 30px;
  }

  .dragon-placeholder {
    width: 150px;
    height: 150px;
  }
}

@media (max-width: 480px) {
  .login-container {
    border-radius: 10px;
  }

  .login-left,
  .login-right {
    padding: 20px;
  }

  .system-title {
    font-size: 28px;
  }
}
</style>
