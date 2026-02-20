import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ImpressumPage from './pages/ImpressumPage'
import DatenschutzPage from './pages/DatenschutzPage'
import CommunityPage from './pages/CommunityPage'
import PageLoader from './components/PageLoader'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const minTime = 1500
    const start = Date.now()
    const onDone = () => {
      const elapsed = Date.now() - start
      const remaining = Math.max(0, minTime - elapsed)
      setTimeout(() => setLoading(false), remaining)
    }
    if (document.readyState === 'complete') onDone()
    else window.addEventListener('load', onDone)
    return () => window.removeEventListener('load', onDone)
  }, [])

  return (
    <>
      <PageLoader visible={loading} />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="impressum" element={<ImpressumPage />} />
            <Route path="datenschutz" element={<DatenschutzPage />} />
            <Route path="community" element={<CommunityPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}
