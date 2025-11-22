import { localCache } from '../utils/cache';
import { BASE_URL, TIME_OUT } from './config';
import MyRequest from './request/index';

export const HTTP = new MyRequest({
  baseURL: BASE_URL,
  timeout: TIME_OUT,
  interceptors: {
    requestInterceptor: (config) => {
      // const token = localCache.getItem('token')
      // if (config.headers && token) {
      //   config.headers.Authorization = `Bearer ${token}`
      // }
      return config;
    },
    requestInterceptorCatch: (err) => {
      return err;
    },
    responseInterceptor: (res) => {
      return res;
    },
    responseInterceptorCatch: (err) => {
      return err;
    },
  },
})