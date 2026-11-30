import { lazy, Suspense } from 'react'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RouteFallback from './components/common/RouteFallback'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'

const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const AskAiPage = lazy(() => import('./pages/AskAiPage'))
const SchemesPage = lazy(() => import('./pages/SchemesPage'))
const ConflictsPage = lazy(() => import('./pages/ConflictsPage'))
const SourcesPage = lazy(() => import('./pages/SourcesPage'))

function withSuspense(element) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={withSuspense(<DashboardPage />)} />
          <Route path="/ask-ai" element={withSuspense(<AskAiPage />)} />
          <Route path="/faqs" element={withSuspense(<AskAiPage />)} />
          <Route path="/schemes" element={withSuspense(<SchemesPage />)} />
          <Route path="/conflicts" element={withSuspense(<ConflictsPage />)} />
          <Route path="/sources" element={withSuspense(<SourcesPage />)} />
          <Route path="/about" element={withSuspense(<SourcesPage />)} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
