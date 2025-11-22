import { memo, Suspense } from "react"
import type { ReactNode } from "React"
import { Outlet } from "react-router-dom"
import NavBar from "./c-cnps/nav-bar"

// 定义props推荐使用React.FC<P> P是泛型
interface DProps {
  children?: ReactNode // children是可选的，最好使用ReactNode进行定义，方便代码提示和类型检查
  // name: string;
}

const Discover: React.FC<DProps> = () => {
  return (
    <div>
      <NavBar></NavBar>
      <div className="main">
        <Suspense fallback="加载中...">
          <Outlet />
        </Suspense>
      </div>
    </div>
  )
}

export default memo(Discover)
