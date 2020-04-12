import that from '@/main'
import axios from 'axios'
import project from '@/configs/project'
import { Message } from 'element-ui'
import { getToken, removeToken } from '@/utils/tokenUtils'
import { deepCopyPojo } from '@/utils/objectUtils'

const tokenKey = 'Token'

const request = axios.create({
  baseURL: project.baseRequestUrl,
  timeout: 10000
})

const source = axios.CancelToken.source();

request.interceptors.request.use(
  config => {
    if (config.params) {
      let paramsCopy = deepCopyPojo(config.params)
      for (let key of Object.keys(paramsCopy)) {
        if (paramsCopy[key] instanceof Array) {
          paramsCopy[key] = paramsCopy[key].join(',') // 将数组转换为后端可以处理的格式
        }
      }
      config.params = paramsCopy
    }
    config.headers[tokenKey] = getToken()
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

request.interceptors.response.use(
  response => {
    let result = response.data

    if (result.code === 200) {
      return result
    }

    // 需要登录
    if (result.code === 301) {
      source.cancel()
      if (getToken()) {
        removeToken()
        Message({
          message: '登录信息已过期',
          type: 'error',
          duration: 5 * 1000
        })
      } else {
        Message({
          message: '请先登录',
          type: 'error',
          duration: 5 * 1000
        })
      }
      that.$router.push({ name: 'Login' })
      return Promise.reject(new Error(result.message || 'Error'))
    }

    if (result.code !== 200) {
      Message({
        message: result.data || 'Error',
        type: 'error',
        duration: 5 * 1000
      })
      return Promise.reject(new Error(result.message || 'Error'))
    }
  },
  error => {
    Message({
      message: '后台程序异常',
      type: 'error',
      duration: 5 * 1000
    })
    return Promise.reject(error)
  }
)

export default request 
