// export const BASE_URL = 'https://api.github.com';
const TIME_OUT = 10000;

let BASE_URL:string; 
// 2. 依赖webpack.config.js中定义的process.env.NODE_ENV
// switch (process.env.NODE_ENV) {
//   case 'development':
//     BASE_URL = 'https://api.github.com';
//     break;
//   case 'production':
//     BASE_URL = 'https://api.github.com';
//     break;
//   case 'test':
//     BASE_URL = 'https://api.github.com';
//     break; 
//   default:
//     BASE_URL = 'https://api.github.com';
// }

// 3. 创建环境变量
BASE_URL = process.env.REACT_APP_BASE_URL;

export { BASE_URL, TIME_OUT };

