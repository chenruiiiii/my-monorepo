import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

interface MyInterceptors<T = any> {
  requestInterceptor?: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig>;
  requestInterceptorCatch?: (err: any) => any;
  responseInterceptor?: (res: AxiosResponse<T>) => AxiosResponse<T> | Promise<AxiosResponse<T>>;
  responseInterceptorCatch?: (err: any) => any;
}

interface MyRequestConfig<T = any> extends AxiosRequestConfig{
  interceptors?: MyInterceptors<T>
}

export default class MyRequest{
  instance: AxiosInstance;

  constructor(config: MyRequestConfig) {
    this.instance = axios.create(config)

    // 全局拦截器
    this.instance.interceptors.request.use((config) => {
      return config
    }, (err) => {
      return err
    })

    this.instance.interceptors.response.use((res) => {
      return res.data
    }, (err) => {
      return err
    })

    // 实例拦截器
    this.instance.interceptors.request.use(
      config.interceptors?.requestInterceptor,
      config.interceptors?.requestInterceptorCatch
    )
    this.instance.interceptors.response.use(
      config.interceptors?.responseInterceptor,
      config.interceptors?.responseInterceptorCatch
    )
  }

  async request<T = any>(config: MyRequestConfig<T>): Promise<T> {
    const res = await this.instance.request(config);
    return res.data;
  }

  get<T = any>(config: MyRequestConfig<T>): Promise<T> {
    return this.request({ ...config, method: 'GET' });
  }

  post<T = any>(config: MyRequestConfig<T>): Promise<T> {
    return this.request({ ...config, method: 'POST' });
  }
  
  put<T = any>(config: MyRequestConfig<T>): Promise<T> {
    return this.request({ ...config, method: 'PUT' });
  }

  delete<T = any>(config: MyRequestConfig<T>): Promise<T> {
    return this.request({ ...config, method: 'DELETE' });
  }
}