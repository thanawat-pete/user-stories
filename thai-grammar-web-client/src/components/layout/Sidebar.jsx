import React from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Layout, 
  Library, 
  PieChart, 
  Settings as SettingsIcon, 
  LogOut,
  Sparkles,
  Languages
} from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { t, i18n } = useTranslation()

  const menuItems = [
    { id: 'editor', icon: Sparkles, label: t('nav.editor') },
    { id: 'library', icon: Library, label: t('nav.library') },
    { id: 'dashboard', icon: PieChart, label: t('nav.dashboard') },
    { id: 'settings', icon: SettingsIcon, label: t('nav.settings') },
  ]

  const toggleLanguage = () => {
    const nextLng = i18n.language === 'th' ? 'en' : 'th'
    i18n.changeLanguage(nextLng)
  }

  return (
    <aside className="sidebar glass-morphism">
      <div className="logo-section">
        <div className="logo-icon">T</div>
        <span className="logo-text">T-Check</span>
      </div>

      <nav className="nav-menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="language-toggle-container">
          <button className="lang-toggle-btn" onClick={toggleLanguage}>
            <Languages size={18} />
            <span>{i18n.language === 'th' ? 'English' : 'ภาษาไทย'}</span>
          </button>
        </div>
        
        <div className="user-profile">
          <div className="avatar">JD</div>
          <div className="user-info">
            <p className="user-name">John Doe</p>
            <p className="user-tier">{t('common.pro')}</p>
          </div>
        </div>
        <button className="logout-btn" title={t('nav.logout')}>
          <LogOut size={18} />
        </button>
      </div>

      <style jsx>{`
        .sidebar {
          width: 260px;
          height: 100vh;
          display: flex;
          flex-direction: column;
          padding: 24px 16px;
          border-right: 1px solid var(--border);
          z-index: 50;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 40px;
          padding-left: 8px;
        }

        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, var(--primary), #818cf8);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: white;
          font-family: var(--font-heading);
        }

        .logo-text {
          font-size: 20px;
          font-weight: 700;
          font-family: var(--font-heading);
          background: linear-gradient(to right, #fff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .nav-menu {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-item {
          padding: 12px 16px;
          border-radius: 12px;
          color: var(--text-muted);
          background: transparent;
          text-align: left;
          width: 100%;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }

        .nav-item.active {
          background: rgba(99, 102, 241, 0.15);
          color: var(--primary);
          border-right: 3px solid var(--primary);
          border-radius: 12px 4px 4px 12px;
        }

        .sidebar-footer {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding-top: 24px;
          border-top: 1px solid var(--border);
        }

        .language-toggle-container {
          padding: 0 8px;
        }

        .lang-toggle-btn {
          width: 100%;
          padding: 10px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text-main);
          font-size: 13px;
          justify-content: center;
        }

        .lang-toggle-btn:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 8px;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }

        .user-info .user-name {
          font-size: 14px;
          font-weight: 500;
          margin: 0;
        }

        .user-info .user-tier {
          font-size: 11px;
          color: var(--primary);
          margin: 0;
        }

        .logout-btn {
          color: var(--text-muted);
          background: transparent;
          padding: 8px;
          border-radius: 8px;
          align-self: flex-start;
          margin-left: 8px;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.1);
          color: var(--error);
        }
      `}</style>
    </aside>
  )
}

export default Sidebar
