import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroPage from './components/HeroPage'
import EnkripsiPage from './components/EnkripsiPage'
import DekripsiPage from './components/DekripsiPage'
import AnalisisPage from './components/AnalisisPage'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  const renderPage = () => {
    switch (activeTab) {
      case 'home':     return <HeroPage setActiveTab={setActiveTab} />
      case 'enkripsi': return <EnkripsiPage />
      case 'dekripsi': return <DekripsiPage />
      case 'analisis': return <AnalisisPage />
      default:         return <HeroPage setActiveTab={setActiveTab} />
    }
  }

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0f' }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>
        {renderPage()}
      </main>
      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4 text-center"
              style={{ background: 'rgba(10,10,15,0.95)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500 mb-3">
            <span>🔐 Sistem Pengamanan Data</span>
            <span>•</span>
            <span>Kriptografi Substitusi Sederhana</span>
            <span>•</span>
            <span>Kelompok 2</span>
            <span>•</span>
            <span>Matematika Diskrit</span>
            <span>•</span>
            <span>Teknik Informatika</span>
          </div>
          <p className="text-xs text-slate-600">
            Projek Akhir Semester — Pengamanan Data dengan Simple Substitution Cipher
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
