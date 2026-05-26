import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ArafahSchedule from './ArafahSchedule'
import ArafahFamilySchedule from './ArafahFamilySchedule'

function Home() {
  return (
    <div style={{
      background: '#0d0d0d',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '24px',
      fontFamily: 'Georgia, serif',
      padding: '40px 20px',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '4px', color: '#c9a84c', marginBottom: '8px', fontFamily: 'sans-serif' }}>
          ٩ ذو الحجة
        </div>
        <div style={{ fontSize: '28px', color: '#f5e6c8', fontWeight: 'bold', marginBottom: '6px' }}>
          Yawm al-Arafah
        </div>
        <div style={{ fontSize: '13px', color: '#666', fontFamily: 'sans-serif' }}>
          Choose your schedule
        </div>
      </div>

      <Link to="/personal" style={{ textDecoration: 'none', width: '100%', maxWidth: '320px' }}>
        <div style={{
          background: '#c9a84c15',
          border: '1px solid #c9a84c44',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center',
          cursor: 'pointer',
        }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>🌙</div>
          <div style={{ color: '#c9a84c', fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
            Personal Schedule
          </div>
          <div style={{ color: '#666', fontSize: '12px', fontFamily: 'sans-serif' }}>
            Full adhkar, duas & personal intentions
          </div>
        </div>
      </Link>

      <Link to="/family" style={{ textDecoration: 'none', width: '100%', maxWidth: '320px' }}>
        <div style={{
          background: '#4caf5015',
          border: '1px solid #4caf5044',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center',
          cursor: 'pointer',
        }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>🤍</div>
          <div style={{ color: '#4caf50', fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
            Family Schedule
          </div>
          <div style={{ color: '#666', fontSize: '12px', fontFamily: 'sans-serif' }}>
            Duas for Mum, Dad, siblings & family
          </div>
        </div>
      </Link>

      <div style={{ color: '#333', fontSize: '11px', fontFamily: 'sans-serif', marginTop: '16px', letterSpacing: '1px' }}>
        ✦ Share the family link with your loved ones ✦
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/personal" element={<ArafahSchedule />} />
        <Route path="/family" element={<ArafahFamilySchedule />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
