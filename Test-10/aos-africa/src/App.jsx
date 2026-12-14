import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

// les pages lourdes (galeries, carte) ne sont chargées qu'à la demande
const Agency = lazy(() => import('./pages/Agency.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const Works = lazy(() => import('./pages/Works.jsx'))
const Project = lazy(() => import('./pages/Project.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="agence" element={<Agency />} />
          <Route path="metiers" element={<Services />} />
          <Route path="realisations" element={<Works />} />
          <Route path="realisations/:slug" element={<Project />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
