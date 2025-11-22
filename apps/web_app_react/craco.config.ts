// @ts-nocheck （临时添加，解决问题后删除）
import path from "path"
// import CracoAlias from 'craco-alias';
import CracoLessPlugin from "craco-less"
// import postcssPx2Rem from "postcss-pxtorem"

// isProd 判断
const isProd = process.env.NODE_ENV === "production"

// 用 export default 导出配置（关键！让文件成为模块）
export default {
  plugins: [
    {
      plugin: CracoLessPlugin,
      options: {
        lessLoaderOptions: {
          lessOptions: {
            sourceMap: true,
            javascriptEnabled: true,
          },
        },
      },
    },
    // {
    //   plugin: CracoAlias,
    //   options: {
    //     source: "tsconfig",
    //     tsConfigPath: "./tsconfig.json",
    //     baseUrl: "./",
    //     paths: {
    //       "@/*": ["src/*"]
    //     },
    //   },
    // },
  ],
  style: {
    postcss: {
      mode: "extends",
      loaderOptions: () => ({
        postcssOptions: {
          ident: "postcss",
          config: false,
          plugins: [
            // postcssPx2Rem({
            //   rootValue: 37.5,
            //   propList: ["*"],
            //   exclude: /node_modules/i,
            //   sourceMap: true,
            // }),
          ],
        },
        sourceMap: false,
      }),
    },
  },
  webpack: {
    alias: {
      "@": path.resolve(__dirname, "src/"),
    },
    extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
    configure: (webpackConfig: any) => {
      if (isProd) {
        webpackConfig.devtool = false
        webpackConfig.optimization = {
          splitChunks: {
            chunks: "async",
            minSize: 40000,
            maxAsyncRequests: 10,
            maxInitialRequests: 10,
            automaticNameDelimiter: "~",
            name: false,
            cacheGroups: {
              antd: {
                name: "chunk-antd",
                chunks: "all",
                test: /[\\/]node_modules[\\/](@ant-design|antd-mobile)[\\/]/,
                priority: -7,
              },
              common: {
                name: "chunk-common",
                chunks: "all",
                test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-redux|react-router-dom|redux-persist|react-fastclick)[\\/]/,
                priority: -9,
              },
              vendor: {
                name: "chunk-vendor",
                chunks: "all",
                test: /[\\/]node_modules[\\/](axios|lodash|core-js|react-copy-to-clipboard|crypto-js|web-vitals)[\\/]/,
                priority: -10,
              },
            },
          },
        }
        webpackConfig.output = {
          ...webpackConfig.output,
          publicPath: "./",
        }
      }
      return webpackConfig
    },
  },
  babel: {
    plugins: [
      [
        "babel-plugin-transform-remove-console",
        { exclude: isProd ? ["error", "warn"] : ["error", "warn", "log"] },
      ],
    ],
  },
}
