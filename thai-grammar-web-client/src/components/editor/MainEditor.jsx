import React, { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Search, 
  RotateCcw, 
  ChevronRight,
  Info
} from 'lucide-react'

const MainEditor = ({ content, setContent }) => {
  const { t } = useTranslation()
  const [highlights, setHighlights] = useState([])
  const [score, setScore] = useState(100)
  const editorRef = useRef(null)

  const handleInput = (e) => {
    setContent(e.target.value)
    setHighlights([])
  }

  const simulateCheck = () => {
    const mistakes = [
      { text: 'นะค่ะ', suggestion: 'นะคะ', type: 'grammar', start: content.indexOf('นะค่ะ') },
      { text: 'สังเกตุ', suggestion: 'สังเกต', type: 'spelling', start: content.indexOf('สังเกตุ') }
    ].filter(m => m.start !== -1)

    setHighlights(mistakes)
    setScore(100 - (mistakes.length * 5))
  }

  return (
    <div className="editor-view">
      <div className="editor-main">
        <div className="text-area-wrapper glass-morphism">
          <textarea
            ref={editorRef}
            className="real-textarea"
            value={content}
            onChange={handleInput}
            placeholder={t('editor.placeholder')}
            spellCheck="false"
          />
        </div>
      </div>

      <aside className="editor-sidebar glass-morphism">
        <div className="stat-card">
          <p className="stat-label">{t('editor.qualityScore')}</p>
          <p className={`stat-value ${score < 90 ? 'warning' : 'success'}`}>{score}</p>
        </div>

        <div className="suggestion-section">
          <div className="section-header">
            <Info size={16} />
            <span>{t('editor.recommendations')}</span>
          </div>

          <div className="suggestion-list">
            {highlights.length > 0 ? highlights.map((h, i) => (
              <div key={i} className="suggestion-item">
                <div className="error-text">"{h.text}"</div>
                <ChevronRight size={14} className="arrow" />
                <button 
                  className="fix-btn"
                  onClick={() => {
                    const next = content.replace(h.text, h.suggestion)
                    setContent(next)
                    setHighlights(highlights.filter((_, idx) => idx !== i))
                  }}
                >
                  {h.suggestion}
                </button>
              </div>
            )) : (
              <div className="empty-suggestions">
                <p>{t('editor.noErrors')}</p>
              </div>
            )}
          </div>
        </div>

        <button 
          className="check-action-btn"
          onClick={simulateCheck}
        >
          <Search size={18} />
          <span>{t('editor.checkAction')}</span>
        </button>
      </aside>

      <style jsx>{`
        .editor-view {
          display: flex;
          height: calc(100vh - 72px);
          padding: 24px;
          gap: 24px;
        }

        .editor-main {
          flex: 1;
          height: 100%;
        }

        .text-area-wrapper {
          height: 100%;
          border-radius: 16px;
          position: relative;
          padding: 32px;
        }

        .real-textarea {
          width: 100%;
          height: 100%;
          background: transparent;
          border: none;
          color: var(--text-main);
          font-family: var(--font-thai);
          font-size: 18px;
          line-height: 1.8;
          resize: none;
          outline: none;
        }

        .editor-sidebar {
          width: 320px;
          border-radius: 16px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .stat-card {
          text-align: center;
          padding: 20px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
        }

        .stat-label {
          font-size: 12px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .stat-value {
          font-size: 48px;
          font-weight: 700;
          font-family: var(--font-heading);
        }

        .stat-value.success { color: var(--success); }
        .stat-value.warning { color: var(--warning); }

        .suggestion-section {
          flex: 1;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-muted);
          margin-bottom: 20px;
        }

        .suggestion-item {
          padding: 16px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid transparent;
          transition: all 0.2s;
        }

        .suggestion-item:hover {
          border-color: var(--primary);
        }

        .error-text {
          color: var(--error);
          font-weight: 500;
        }

        .fix-btn {
          background: var(--primary);
          color: white;
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 14px;
        }

        .check-action-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, var(--primary), #818cf8);
          color: white;
          border-radius: 12px;
          justify-content: center;
          font-weight: 600;
          box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
        }

        .empty-suggestions {
          text-align: center;
          color: var(--text-muted);
          padding-top: 40px;
        }
      `}</style>
    </div>
  )
}

export default MainEditor
