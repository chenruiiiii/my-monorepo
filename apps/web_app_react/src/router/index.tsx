import { lazy } from 'react'
import { Navigate, RouteObject } from 'react-router-dom'

const Discover = lazy(() => import('../views/discover/index'))
const Focus = lazy(() => import('../views/focus/index'))
const Mine = lazy(() => import('../views/mine/index'))
const Recommend = lazy(() => import('../views/discover/c-views/recommend/index'))
const Songs = lazy(() => import('../views/discover/c-views/songs/index'))
const Ranking = lazy(() => import('../views/discover/c-views/ranking/index'))
// const Djradio = lazy(() => import('../views/discover/c-views/djradio/index'))
// const Artist = lazy(() => import('../views/discover/c-views/artist/index'))
// const Album = lazy(() => import('../views/discover/c-views/album/index'))
// const Song = lazy(() => import('../views/discover/c-views/song/index'))

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/discover" />,
  },
  {
    path: '/discover',
    element: <Discover />,
    children: [
      {
        index: true,
        element: <Navigate to="/discover/recommend" />,
      },
      {
        path: '/discover/recommend',
        element: <Recommend />,
      },
      {
        path: '/discover/songs',
        element: <Songs />,
      },
      {
        path: '/discover/ranking',
        element: <Ranking />,
      },
      // {
      //   path: '/discover/djradio',
      //   element: <Djradio />,
      // },
      // {
      //   path: '/discover/artist',
      //   element: <Artist />,
      // },
      // {
      //   path: '/discover/album',
      //   element: <Album />,
      // },
      // {
      //   path: '/discover/song/:id',
      //   element: <Song/>,
      // }
    ],
  },
  {
    path: '/mine',
    element: <Mine />,
  },
  {
    path: '/focus',
    element: <Focus />,
  },
  {
    path: '/download',
    element: <Focus />,
  },
]

export default routes
