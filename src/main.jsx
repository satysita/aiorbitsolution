
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

import App from './App.jsx'
import AcademyHome from './academy/components/pages/AcademyHome.jsx'
import CoursesPage from './academy/components/pages/CoursesPage.jsx'
import CourseDetail from './academy/components/pages/CourseDetail.jsx'
import CareerGuidance from './academy/components/pages/CareerGuidance.jsx'
import Inquiry from './academy/components/pages/Inquiry.jsx'
import AcademyLayout from './academy/components/AcademyLayout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Main AI Orbit Solution Website */}
        <Route path="/" element={<App />} />

        {/* Academy pages share one navbar, footer and inquiry popup */}
        <Route path="/academy" element={<AcademyLayout />}>
          <Route index element={<AcademyHome />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="career-guidance" element={<CareerGuidance />} />
          <Route path="counselling" element={<CareerGuidance />} />
          <Route path="admission" element={<CareerGuidance />} />
          <Route path="inquiry" element={<Inquiry />} />
          <Route path="contact" element={<Inquiry />} />
          <Route path="courses/:slug" element={<CourseDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
