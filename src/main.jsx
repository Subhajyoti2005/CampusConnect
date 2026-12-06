import React, { Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { StoreProvider } from './store'
import Layout from './components/Layout'
import './styles.css'

const Home = lazy(() => import('./pages/Home'))
const Events = lazy(() => import('./pages/Events'))
const EventDetails = lazy(() => import('./pages/EventDetails'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Registrations = lazy(() => import('./pages/Registrations'))
const Admin = lazy(() => import('./pages/Admin'))

function App() {
  return <StoreProvider><BrowserRouter><Layout><Suspense fallback={<div className="loading"><span className="spinner"/> Loading workspace…</div>}>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/events" element={<Events/>}/>
      <Route path="/events/:id" element={<EventDetails/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/registrations" element={<Registrations/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>
  </Suspense></Layout></BrowserRouter></StoreProvider>
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)