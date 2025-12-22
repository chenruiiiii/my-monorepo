import ReactDOM from 'react-dom/client'
import App from './App'
import './assets/styles/common.less'
import './assets/styles/reset.less'
import './assets/styles/var.less'
import './assets/font/test.less'
// 重置样式 normalize.css
import 'normalize.css'
import { Provider } from 'react-redux'
import { HashRouter } from 'react-router-dom'
import store from './stores'
import { ThemeProvider } from 'styled-components'
import theme from './assets/theme'
import { localCache } from './utils/cache'
import { setPlaylist } from './stores/modules/player'

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)
root.render(
  <Provider store={store}>
    {/* 使用styled_components 创建全局样式 */}
    <ThemeProvider theme={theme}>
      <HashRouter>
        <App />
      </HashRouter>
    </ThemeProvider>
  </Provider>,
)
