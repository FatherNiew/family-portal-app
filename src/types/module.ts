// 模块配置类型定义

export interface ModuleConfig {
  id: number
  moduleCode: string
  moduleName: string
  icon: string
  description: string
  sortOrder: number
  targetUrl?: string
}

export interface CategoryInfo {
  id: number
  name: string
  parentId: number
}

export interface ModuleDetail extends ModuleConfig {
  categories?: CategoryInfo[]
}
