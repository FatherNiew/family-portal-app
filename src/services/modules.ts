import request from "./request"
import type { ModuleConfig, ModuleDetail } from "@/types/module"

/**
 * 获取用户可用的模块列表
 */
export const getUserAvailableModules = async (): Promise<ModuleConfig[]> => {
  const res: any = await request.get("/api/modules/user-available")
  return (res as any).data || []
}

/**
 * 获取模块详情（包含分类信息）
 */
export const getModuleDetail = async (moduleCode: string): Promise<ModuleDetail> => {
  const res: any = await request.get(`/api/modules/${moduleCode}/detail`)
  return (res as any).data
}
