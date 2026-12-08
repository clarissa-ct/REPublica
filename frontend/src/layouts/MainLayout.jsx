
import { Outlet } from 'react-router-dom'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import './MainLayout.css'

export default function MainLayout() {
  return (
    <div className="main-layout">
      <Header />

      <div className="main-layout-content">
        <Outlet />
      </div>

      <Footer />
    </div>
  )
}
