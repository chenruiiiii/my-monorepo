/// <reference types="react-scripts" />

// 添加全局变量 REACT_APP_BASE_URL
declare namespace NodeJS {
  interface ProcessEnv {
    readonly REACT_APP_BASE_URL: string;
  }
}