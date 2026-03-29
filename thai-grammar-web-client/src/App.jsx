import React, { useState, useEffect } from 'react'
import './App.css'
import Sidebar from './components/layout/Sidebar'
import MainEditor from './components/editor/MainEditor'
import Toolbar from './components/editor/Toolbar'
import DocLibrary from './components/library/DocLibrary'
import QuotaDashboard from './components/dashboard/QuotaDashboard'
import Settings from './components/settings/Settings'

function App() {
  const [activeTab, setActiveTab] = useState('editor')
  const [content, setContent] = useState(() => {
    return localStorage.getItem('t-check-draft') || ''
  })
  const [saveStatus, setSaveStatus] = useState('บันทึกร่างแล้ว')

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('t-check-draft', content)
      setSaveStatus('บันทึกร่างแล้ว')
    }, 1000)
    
    setSaveStatus('กำลังบันทึก...')
    return () => clearTimeout(timer)
  }, [content])

  const renderContent = () => {
    switch (activeTab) {
      case 'editor':
        return (
          <div className="editor-container">
            <Toolbar 
              onSave={() => alert('บันทึกเอกสารเรียบร้อย')} 
              status={saveStatus}
            />
            <MainEditor 
              content={content} 
              setContent={setContent} 
            />
          </div>
        )
      case 'library':
        return <DocLibrary />
      case 'dashboard':
        return <QuotaDashboard />
      case 'settings':
        return <Settings />
      default:
        return <MainEditor content={content} setContent={setContent} />
    }
  }

  return (
    <div className="app-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  )
}

export default App
