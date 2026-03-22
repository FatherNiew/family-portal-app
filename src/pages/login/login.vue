<template>
  <view class="login-container">
    <view class="login-box">
      <view class="login-header">
        <text class="login-title">欢迎登录</text>
        <text class="login-subtitle">家庭文件管理系统</text>
      </view>
      <view class="login-form">
        <view class="form-item">
          <text class="form-label">用户名</text>
          <input
            v-model="username"
            class="form-input"
            type="text"
            placeholder="请输入用户名"
            placeholder-class="input-placeholder"
          />
        </view>
        <view class="form-item">
          <text class="form-label">密码</text>
          <input
            v-model="password"
            class="form-input"
            type="password"
            placeholder="请输入密码"
            placeholder-class="input-placeholder"
          />
        </view>
        <view v-if="errorMsg" class="error-msg">{{ errorMsg }}</view>
        <button class="login-btn" @click="handleLogin" :loading="loading">登录</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { login } from '@/services/api'
import { setToken, setUserInfo, clearAuth } from '@/utils/token'

const username = ref('')
const password = ref('')
const errorMsg = ref('')
const loading = ref(false)

const validatePassword = (pwd: string): boolean => {
  const regex = /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/
  return regex.test(pwd)
}

const handleLogin = async () => {
  errorMsg.value = ''

  if (!username.value.trim()) {
    errorMsg.value = '请输入用户名'
    return
  }

  if (!password.value) {
    errorMsg.value = '请输入密码'
    return
  }

  if (!validatePassword(password.value)) {
    errorMsg.value = '密码只能包含数字、字母和特殊字符'
    return
  }

  loading.value = true

  try {
    const res = await login({
      username: username.value,
      password: password.value
    })

    if (res.token) {
      // 保存 Token
      setToken(res.token)
      // 保存用户信息
      setUserInfo({
        userId: res.userId || '',
        username: res.username || username.value,
        nickname: res.nickname || username.value,
        avatar: res.avatar || '',
        roles: res.roles || []
      })
      uni.showToast({ title: '登录成功', icon: 'success' })
      setTimeout(() => {
        uni.reLaunch({ url: '/pages/home/home' })
      }, 1000)
    } else {
      errorMsg.value = res.message || '登录失败'
    }
  } catch (error: any) {
    console.error('登录失败:', error)
    // 401 错误时清除认证信息
    if (error?.message?.includes('401')) {
      clearAuth()
    }
    errorMsg.value = error?.message || '登录失败，请检查网络连接'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx;
}

.login-box {
  width: 100%;
  max-width: 600rpx;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 60rpx 40rpx;
  box-shadow: 0 10rpx 40rpx rgba(0, 0, 0, 0.1);
}

.login-header {
  text-align: center;
  margin-bottom: 60rpx;
}

.login-title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 16rpx;
}

.login-subtitle {
  display: block;
  font-size: 28rpx;
  color: #999;
}

.login-form {
  width: 100%;
}

.form-item {
  margin-bottom: 40rpx;
}

.form-label {
  display: block;
  font-size: 28rpx;
  color: #555;
  margin-bottom: 16rpx;
}

.form-input {
  width: 100%;
  height: 88rpx;
  padding: 0 24rpx;
  background-color: #f5f5f5;
  border-radius: 12rpx;
  font-size: 28rpx;
  color: #333;
  border: 2rpx solid transparent;
  box-sizing: border-box;
}

.form-input:focus {
  background-color: #fff;
  border-color: #667eea;
}

.input-placeholder {
  color: #ccc;
}

.error-msg {
  font-size: 26rpx;
  color: #ff4d4f;
  margin-bottom: 24rpx;
  text-align: center;
}

.login-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 32rpx;
  font-weight: bold;
  border-radius: 12rpx;
  border: none;
}

.login-btn:active {
  opacity: 0.9;
}
</style>
