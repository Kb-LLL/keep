import axios from 'axios'

// 创建 axios 实例，统一携带 satoken
const request = axios.create({
    baseURL: '/api',
    timeout: 10000
})

// 请求拦截：自动带上 token
request.interceptors.request.use(config => {
    const token = localStorage.getItem('satoken')
    if (token) {
        config.headers['satoken'] = token
    }
    return config
})

// 响应拦截：401 自动跳登录页
request.interceptors.response.use(
    res => res.data,
    err => {
        if (err.response?.status === 401 || err.response?.data?.code === 401) {
            localStorage.removeItem('satoken')
            localStorage.removeItem('userInfo')
            window.location.href = '/login'
        }
        return Promise.reject(err)
    }
)

export const authApi = {
    login: (data) => request.post('/auth/login', data),
    register: (data) => request.post('/auth/register', data),
    logout: () => request.post('/auth/logout')
}

export default request