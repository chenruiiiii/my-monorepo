import { Suspense } from "react"
import { Outlet, useRoutes } from "react-router-dom"
import routes from "./router/index"
import AppHeader from "./components/app-header"
import AppFooter from "./components/app-footer"

function App() {
  return (
    <div className="App">
      <AppHeader />
      <Suspense fallback="加载中...">
        {useRoutes(routes)} <Outlet />
      </Suspense>
      <AppFooter />
    </div>
  )
}

export default App
