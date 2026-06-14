import { createBrowserRouter } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Blog } from './pages/Blog'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'biz-haqimizda', element: <About /> },
      { path: 'blog', element: <Blog /> },
      { path: 'boglanish', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
