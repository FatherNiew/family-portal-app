export const TOKEN_KEY = 'auth_token'
export const USER_INFO_KEY = 'userInfo'

export interface UserInfo {
  userId: string
  username: string
  nickname: string
  avatar: string
  roles: string[]
}

export const getToken = (): string | null => {
  return uni.getStorageSync(TOKEN_KEY) || null
}

export const setToken = (token: string): void => {
  uni.setStorageSync(TOKEN_KEY, token)
}

export const removeToken = (): void => {
  uni.removeStorageSync(TOKEN_KEY)
}

export const getUserInfo = (): UserInfo | null => {
  return uni.getStorageSync(USER_INFO_KEY) || null
}

export const setUserInfo = (userInfo: UserInfo): void => {
  uni.setStorageSync(USER_INFO_KEY, userInfo)
}

export const removeUserInfo = (): void => {
  uni.removeStorageSync(USER_INFO_KEY)
}

export const clearAuth = (): void => {
  removeToken()
  removeUserInfo()
}

export const checkToken = (): boolean => {
  const token = getToken()
  if (!token) {
    uni.showToast({ title: '请先登录', icon: 'none' })
    setTimeout(() => {
      uni.reLaunch({ url: '/pages/login/login' })
    }, 1500)
    return false
  }
  return true
}

export const isLoggedIn = (): boolean => {
  return !!getToken()
}
