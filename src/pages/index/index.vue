<template>
  <view class="container">
    <view class="header">
      <text class="header-title">文件管理</text>
      <view class="user-info">
        <text class="username">{{ userName }}</text>
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </view>
    </view>
    <view class="file-list">
      <view v-if="fileList.length === 0" class="empty-state">
        <text>暂无文件</text>
      </view>
      <view v-else>
        <view v-for="(file, index) in fileList" :key="index" class="file-item" @click="handleFileClick(file)">
          <view class="file-icon"><text>{{ getFileIcon(file.type) }}</text></view>
          <view class="file-info">
            <text class="file-name">{{ file.name }}</text>
            <text class="file-meta">{{ file.size }} · {{ file.updateTime }}</text>
          </view>
          <view class="file-action"><text class="more-btn">···</text></view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getFileList, logout } from '@/services/api'
import { getToken, getUserInfo, clearAuth } from '@/utils/token'

interface FileInfo {
  id: string
  name: string
  type: string
  size: string
  updateTime: string
  fileInfo?: {
    id: string
    name: string
    path: string
  }
}

const fileList = ref<FileInfo[]>([])
const userName = ref('')

onMounted(async () => {
  if (!getToken()) {
    uni.reLaunch({ url: '/pages/login/login' })
    return
  }
  // 获取用户信息
  const userInfo = getUserInfo()
  if (userInfo) {
    userName.value = userInfo.nickname || userInfo.username
  }
  await loadFileList()
})

const loadFileList = async () => {
  try {
    fileList.value = await getFileList()
  } catch (error) {
    console.error('加载文件列表失败:', error)
    uni.showToast({ title: '加载失败', icon: 'none' })
  }
}

const getFileIcon = (type: string) => {
  const icons: Record<string, string> = { pdf: '📄', doc: '📝', xls: '📊', image: '🖼️', folder: '📁' }
  return icons[type] || '📄'
}

const handleFileClick = (file: FileInfo) => {
  console.log('点击文件:', file)
}

const handleLogout = async () => {
  try {
    // 调用后端登出接口
    await logout()
  } catch (error) {
    console.error('登出失败:', error)
  } finally {
    // 清除本地存储
    clearAuth()
    uni.showToast({ title: '已退出登录', icon: 'success' })
    setTimeout(() => {
      uni.reLaunch({ url: '/pages/login/login' })
    }, 1000)
  }
}
</script>

<style scoped>
.container { min-height: 100vh; background-color: #f5f5f5; }
.header { padding: 30rpx; background-color: #fff; border-bottom: 1rpx solid #eee; display: flex; justify-content: space-between; align-items: center; }
.header-title { font-size: 36rpx; font-weight: bold; color: #333; }
.user-info { display: flex; align-items: center; gap: 20rpx; }
.username { font-size: 28rpx; color: #666; }
.logout-btn { font-size: 24rpx; padding: 10rpx 20rpx; height: auto; line-height: 1.5; background-color: #f5f5f5; color: #666; border-radius: 8rpx; }
.file-list { padding: 20rpx; }
.empty-state { display: flex; justify-content: center; padding: 200rpx 0; color: #999; }
.file-item { display: flex; align-items: center; padding: 24rpx; margin-bottom: 20rpx; background-color: #fff; border-radius: 12rpx; }
.file-icon { font-size: 48rpx; margin-right: 20rpx; }
.file-info { flex: 1; display: flex; flex-direction: column; }
.file-name { font-size: 28rpx; color: #333; margin-bottom: 8rpx; }
.file-meta { font-size: 24rpx; color: #999; }
.file-action { margin-left: 20rpx; }
.more-btn { font-size: 32rpx; color: #999; padding: 10rpx 20rpx; }
</style>
