import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import MainLayout from './layouts/MainLayout'
import AskAiPage from './pages/AskAiPage'
import ConflictsPage from './pages/ConflictsPage'
import DashboardPage from './pages/DashboardPage'
import HomePage from './pages/HomePage'
import SchemesPage from './pages/SchemesPage'
import SourcesPage from './pages/SourcesPage'

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/ask-ai" element={<AskAiPage />} />
          <Route path="/schemes" element={<SchemesPage />} />
          <Route path="/conflicts" element={<ConflictsPage />} />
          <Route path="/sources" element={<SourcesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
