import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { NavWrapper } from './style'
import { NavLink } from 'react-router-dom'
import { discoverMenu } from '@/assets/data/discover/recommend/discover_data'

interface IProps {
  children?: ReactNode
}

const NavBar: React.FC<IProps> = () => {
  return (
    <NavWrapper>
      <div className="nav wrap-v1">
        {discoverMenu &&
          discoverMenu.map((item) => {
            return (
              <div className="item" key={item.link}>
                <NavLink
                  to={item.link}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                >
                  {item.title}
                </NavLink>
              </div>
            )
          })}
      </div>
    </NavWrapper>
  )
}

export default memo(NavBar)
