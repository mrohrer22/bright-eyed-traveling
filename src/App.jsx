import { useState } from 'react'
import Header from './components/layout/Header';
import Footer from './components/layout/Footer'
import HomePage from './components/pages/HomePage';
import AboutPage from './components/pages/AboutPage';
import './App.css'
import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';

function App() {

  return (
    <div id="body-container">
          <BrowserRouter>
            <Header />
              <Routes>
                  <Route path="/" element={<HomePage />} />
                  {/* <Route
                      path="/recommendations"
                      element={<RecommendationsPage />}
                  />
                  <Route
                      path="/submit"
                      element={
                          <SubmitPage />}
                  /> */}
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            <Footer />
          </BrowserRouter>
      </div>
  )
}

export default App
