import { TOKEN_KEY } from "@/utils/token";

interface RequestOptions { url: string; method?: string; data?: any; header?: any }
interface RequestResponse { code: number; message: string; data: any }

// ���������� - �Զ����� Token
const addTokenToHeader = (header: any = {}): any => {
  const token = uni.getStorageSync(TOKEN_KEY)
  console.log('--- 当前读取到的Token ---', token)
  if (token) {
    return {
      ...header,
      'Authorization': 'Bearer ' + token
    }
  }
  return header
}

const request = {
  baseURL: "http://localhost:8080",

  request(options: RequestOptions): Promise<RequestResponse> {
    return new Promise((resolve, reject) => {
      const token = uni.getStorageSync("token")

      uni.request({
        url: this.baseURL + options.url,
        method: options.method || "GET",
        data: options.data,
        header: addTokenToHeader({
          "Content-Type": "application/json",
          ...options.header
        }),
        success: (res: any) => {
          // ���� HTTP ״̬�� 401
          if (res.statusCode === 401) {
            // Token ��Ч����ڣ������֤��Ϣ����ת��¼ҳ
            uni.removeStorageSync('token')
            uni.removeStorageSync('userInfo')
            uni.showModal({
              title: '��ʾ',
              content: '��¼�ѹ��ڣ������µ�¼',
              showCancel: false,
              success: () => {
                uni.reLaunch({ url: '/pages/login/login' })
              }
            })
            reject(new Error("401 Unauthorized"))
            return
          }

          const responseData = res.data as RequestResponse

          // ���ҵ��״̬��
          if (responseData.code === 200) {
            resolve(responseData)
          } else {
            // ҵ����󣬷��ش�����Ϣ
            uni.showToast({ title: responseData.message || "����ʧ��", icon: "none" })
            reject(new Error(responseData.message || "����ʧ��"))
          }
        },
        fail: (err: any) => {
          uni.showToast({ title: "�������", icon: "none" })
          reject(err)
        }
      })
    })
  },

  get(url: string, data?: any, header?: any) {
    return this.request({ url, method: "GET", data, header })
  },

  post(url: string, data?: any, header?: any) {
    return this.request({ url, method: "POST", data, header })
  },

  delete(url: string, data?: any, header?: any) {
    return this.request({ url, method: "DELETE", data, header })
  }
}

export default request
