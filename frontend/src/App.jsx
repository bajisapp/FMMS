import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'  // ✅ Router
// Have to install npm install react-router-dom
// It allows page navigation without reloading the page.
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import MenuItems from './pages/MenuItems'
import Categories from './pages/Categories'
import DashboardHome from './pages/DashboardHome'

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={ <PublicRoute>
      <Login />
    </PublicRoute>} />
      <Route path="/register" element={<PublicRoute>
      <Register />
    </PublicRoute>} />
       <Route path="/dashboard" element={<ProtectedRoute>
      <Dashboard />
    </ProtectedRoute> }>
    <Route path="dashboardhome" element={<DashboardHome />} />
      <Route path="categories" element={<Categories />} />
      <Route path="menuitems" element={<MenuItems />} />
    </Route>
    </Routes>
    </BrowserRouter>

      {/* Your routes / components */}
      <ToastContainer
        position="top-right"
        autoClose={3000}   // 3 seconds
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  )
}

export default App
