<template>
  <view class="module-card" @click="handleClick">
    <view class="card-icon">{{ props.module.icon }}</view>
    <view class="card-content">
      <text class="card-title">{{ props.module.moduleName }}</text>
      <text class="card-desc">{{ props.module.description }}</text>
    </view>
    <view class="card-arrow">›</view>
  </view>
</template>

<script setup lang="ts">
import type { ModuleConfig } from '@/types/module'

interface Props {
  module: ModuleConfig
}

const props = defineProps<Props>()

const handleClick = () => {
  const targetUrl = props.module.targetUrl || `/pages/modules/${props.module.moduleCode.toLowerCase()}/index`
  uni.navigateTo({ url: targetUrl })
}
</script>

<style scoped>
.module-card {
  display: flex;
  align-items: center;
  background-color: #fff;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.module-card:active {
  transform: scale(0.98);
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.12);
}

.card-icon {
  width: 100rpx;
  height: 100rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20rpx;
  margin-right: 24rpx;
}

.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.card-desc {
  font-size: 24rpx;
  color: #999;
}

.card-arrow {
  font-size: 40rpx;
  color: #ccc;
  margin-left: 16rpx;
}
</style>
