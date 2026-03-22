import request from "./request"
export interface FileInfo { id: string; name: string; type: string; size: string; updateTime: string }
export interface LoginRequest { username: string; password: string }
export interface LoginResponse { 
  token: string
  message?: string
  userId?: string
  username?: string
  nickname?: string
  avatar?: string
  roles?: string[]
}
export const login = async (data: LoginRequest): Promise<LoginResponse> => { const res = await request.post("/login", data); return res.data as LoginResponse }
export const getFileList = async (): Promise<FileInfo[]> => { const res: any = await request.get("/files/list"); return (res as any).data || [] }
export const uploadFile = async (file: any): Promise<any> => { return request.post("/files/upload", file) }
export const deleteFile = async (id: string): Promise<void> => { await request.delete("/files/" + id) }
export const logout = async (): Promise<void> => { await request.post("/logout") }
