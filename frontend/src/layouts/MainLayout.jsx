import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import FooterBanner from '../components/common/FooterBanner'
import Sidebar from '../components/common/Sidebar'
import TopHeader from '../components/common/TopHeader'

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-text">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-h-screen flex-col lg:pl-[245px]">
        <TopHeader onOpenMenu={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-[1220px] flex-1 px-4 pb-8 pt-2 sm:px-6 lg:px-8">
          <Outlet />
          <FooterBanner />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
