import { Suspense } from 'react'
import { Outlet, useRoutes } from 'react-router-dom'
import routes from './router/index'
import AppHeader from './components/app-header'
import AppFooter from './components/app-footer'
import BackToTop from './components/back-to-top'
import Player from './components/player'

function App() {
  return (
    <div className="App" id="App">
      <AppHeader />
      <Suspense fallback="加载中...">
        {useRoutes(routes)} <Outlet />
      </Suspense>
      <AppFooter />
      {/* <BackToTop></BackToTop> */}
      <Player></Player>
    </div>
  )
}

export default App
