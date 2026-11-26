import { useState } from 'react'
import Header from './components/layout/Header';
import HomePage from './components/pages/HomePage';
import './App.css'

function App() {

  return (
    <div id="body-container">
            <Header />
            <Routes>
                <Route path="/" element={<HomePage />} />
                {/* <Route
                    path="/recommendations"
                    element={
                        <ArtworksPage
                            // artworks={allArtworks}
                            // isLoading={isLoading}
                            // artworksError={artworksError}
                        />
                    }
                />
                <Route
                    path="/submit"
                    element={
                        <EventsPage
                            // events={allEvents}
                            // isLoading={isLoading}
                            // eventsError={eventsError}
                        />
                    }
                />
                <Route path="/about" element={<AboutPage />} /> */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
            <Footer />
  )
}

export default App
