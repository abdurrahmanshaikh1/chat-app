import HomeLayout from '@/layouts/HomeLayout'
import About from '@/pages/About'
import Home from '@/pages/Home'
import React from 'react'
import { createBrowserRouter } from 'react-router'

const AppRouter = () => {

    const router = createBrowserRouter([
        {
            path:'/',
            element:<HomeLayout />,
            children: [
                {
                    path:'home',
                    element:<Home />
                },

                {
                    path:'about',
                    element:<About />
                },
            ]
        }
    ])
  return (
    <div>AppRouter</div>
  )
}

export default AppRouter