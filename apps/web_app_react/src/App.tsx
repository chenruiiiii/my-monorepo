import { Suspense } from 'react'
import { Outlet, useRoutes } from 'react-router-dom'
import routes from './router/index'
import AppHeader from './components/app-header'
import AppFooter from './components/app-footer'
import BackToTop from './components/back-to-top'

function App() {
  return (
    <div className="App" id="App">
      <AppHeader />
      <Suspense fallback="加载中...">
        {useRoutes(routes)} <Outlet />
      </Suspense>
      <AppFooter />
      {/* <BackToTop></BackToTop> */}
    </div>
  )
}

export default App
