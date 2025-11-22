// webpack.config.ts
module.exports = {
  module: {
    rules: [
      {
        test: /\.(png|jpe?g|gif|webp|avif|svg)$/i,
        type: 'asset', // 自动处理为资源文件
        parser: {
          dataUrlCondition: {
            maxSize: 8 * 1024, // 超过 8KB 转为外部文件，否则 Base64 内联
          },
        },
        generator: {
          filename: 'images/[name]-[hash][ext]', // 输出路径和文件名
        },
      },
      {
        test: /\.(png|jpe?g|gif|webp|avif|svg)$/i,
        use: [
          {
            loader: 'file-loader', // 或直接用 Asset Modules
            options: { name: 'images/[name]-[hash].[ext]' },
          },
          {
            loader: 'image-webpack-loader',
            options: {
              mozjpeg: { progressive: true, quality: 75 }, // JPEG 渐进式加载+压缩
              optipng: { enabled: false }, // 关闭 optipng（用 pngquant 替代）
              pngquant: { quality: [0.8, 0.9], speed: 4 }, // PNG 压缩
              gifsicle: { interlaced: false }, // GIF 不交错
              webp: { quality: 80 }, // 转换为 WebP（需配合其他工具）
            },
          },
        ],
        type: 'javascript/auto', // 避免与 Asset Modules 冲突（若使用 file-loader）
      },
    ],
  },
};