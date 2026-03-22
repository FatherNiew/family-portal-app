<template>
  <view class="home-container">
    <!-- 头部区域 -->
    <view class="header">
      <view class="welcome">
        <text class="welcome-text">欢迎回来，</text>
        <text class="username">{{ userInfo?.nickname || userInfo?.username }}</text>
      </view>
      <view class="header-actions">
        <button class="logout-btn" size="mini" @click="handleLogout">退出登录</button>
      </view>
    </view>

    <!-- 应用名称 -->
    <view class="app-title">
      <text class="title-text">多功能个人娱乐大师</text>
      <text class="subtitle">您的全能娱乐中心</text>
    </view>

    <!-- 模块列表 -->
    <view class="modules-section">
      <view class="section-header">
        <text class="section-title">功能模块</text>
      </view>

      <!-- 加载中 -->
      <view v-if="loading" class="loading-state">
        <text class="loading-text">加载中...</text>
      </view>

      <!-- 空状态 -->
      <view v-else-if="modules.length === 0" class="empty-state">
        <text class="empty-icon">📭</text>
        <text class="empty-text">暂无可用模块</text>
        <text class="empty-desc">请联系管理员配置功能模块</text>
      </view>

      <!-- 模块列表 -->
      <view v-else class="module-list">
        <ModuleCard
          v-for="module in modules"
          :key="module.id"
          :module="module"
        />
      </view>
    </view>

    <!-- 底部信息 -->
    <view class="footer">
      <text class="footer-text">© 2026 Family Portal App</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getUserAvailableModules } from '@/services/modules'
import { logout } from '@/services/api'
import type { ModuleConfig } from '@/types/module'
import { getUserInfo, type UserInfo } from '@/utils/token'
import ModuleCard from '@/components/ModuleCard.vue'

const modules = ref<ModuleConfig[]>([])
const loading = ref(true)
const userInfo = ref<UserInfo | null>(null)

const loadModules = async () => {
  console.info('正在加载用户可用模块...')
  try {
    loading.value = true
    const data = await getUserAvailableModules()
    console.info('加载到的模块数据:', data)
    // 按排序顺序排列
    modules.value = data.sort((a: ModuleConfig, b: ModuleConfig) => a.sortOrder - b.sortOrder)
  } catch (error) {
    console.error('加载模块失败:', error)
    uni.showToast({ title: '加载失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

const handleLogout = async () => {
  try {
    await logout()
  } catch (error) {
    console.error('登出错误:', error)
  } finally {
    uni.removeStorageSync('token')
    uni.removeStorageSync('userInfo')
    uni.reLaunch({ url: '/pages/login/login' })
  }
}

onMounted(async () => {
  userInfo.value = getUserInfo()
  await loadModules()
  console.info('模块数据:', modules.value)
})
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 40rpx;
}

/* 头部区域 */
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.welcome {
  display: flex;
  flex-direction: column;
}

.welcome-text {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8rpx;
}

.username {
  font-size: 36rpx;
  font-weight: bold;
  color: #fff;
}

.header-actions {
  display: flex;
  align-items: center;
}

.logout-btn {
  background-color: rgba(255, 255, 255, 0.2);
  color: #fff;
  border: 1rpx solid rgba(255, 255, 255, 0.3);
  font-size: 24rpx;
  padding: 12rpx 24rpx;
  border-radius: 8rpx;
}

.logout-btn::after {
  border: none;
}

/* 应用名称 */
.app-title {
  text-align: center;
  padding: 40rpx 40rpx 30rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  margin-bottom: 30rpx;
}

.title-text {
  display: block;
  font-size: 42rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 12rpx;
}

.subtitle {
  display: block;
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

/* 模块区域 */
.modules-section {
  padding: 0 30rpx;
}

.section-header {
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

/* 加载状态 */
.loading-state {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80rpx 0;
}

.loading-text {
  font-size: 28rpx;
  color: #999;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 100rpx 0;
  background-color: #fff;
  border-radius: 16rpx;
  margin-top: 20rpx;
}

.empty-icon {
  font-size: 100rpx;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #666;
  margin-bottom: 12rpx;
}

.empty-desc {
  font-size: 26rpx;
  color: #999;
}

/* 模块列表 */
.module-list {
  /* 由 ModuleCard 组件处理间距 */
}

/* 底部 */
.footer {
  text-align: center;
  padding: 40rpx;
  margin-top: 60rpx;
}

.footer-text {
  font-size: 24rpx;
  color: #ccc;
}
</style>
