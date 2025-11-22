import path from "path"

module.exports = function override(config: any) {
  console.log("Webpack Alias Config:", config.resolve.alias)
  config.resolve.alias = {
    ...config.resolve.alias,
    "@": path.resolve(__dirname, "src"),
  }
  return config
}
