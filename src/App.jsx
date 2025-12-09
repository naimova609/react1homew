import React from 'react'
import './index.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from './components/Layout'
import Contact from './pages/Contact'
import Category from './pages/Category'
import Info from './pages/Info'
import Home from './pages/Home'


const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'info/:id',
          element: <Info />
        },
        {
          path: '/category',
          element: <Category />
        },
        {
          path: '/contact',
          element: <Contact />
        },
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
