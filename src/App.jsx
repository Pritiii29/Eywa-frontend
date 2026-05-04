import { Navigate, Route, Routes } from 'react-router-dom'
import { PublicLayout } from './layouts/PublicLayout'

import AboutPage from './pages/public/AboutPage'
import BlogDetailPage from './pages/public/BlogDetailPage'
import BlogPage from './pages/public/BlogPage'
import ContactPage from './pages/public/ContactPage'
import HomePage from './pages/public/HomePage'
import PlansPage from './pages/public/PlansPage'


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="blogs" element={<BlogPage />} />
        <Route path="blogs/:slug" element={<BlogDetailPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="plans" element={<PlansPage />} />
      </Route>


      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
