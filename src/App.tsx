import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import { HomePage } from './pages/HomePage'
import { EntryFlowPage } from './pages/EntryFlowPage'
import { EventFlowPage } from './pages/EventFlowPage'
import { RoleFlowPage } from './pages/RoleFlowPage'
import { NftActionsPage } from './pages/NftActionsPage'
import { TokenUsagePage } from './pages/TokenUsagePage'

const navItems = [
  { path: '/', label: 'ダッシュボード' },
  { path: '/entry', label: 'エントリー' },
  { path: '/events', label: 'イベント' },
  { path: '/roles', label: 'ロール' },
  { path: '/nft-actions', label: 'NFT保有者' },
  { path: '/token-usage', label: 'トークン利用' },
]

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="branding">
            <span className="brand-mark">DID</span>
            <div>
              <p className="brand-title">DID モック</p>
              <p className="brand-subtitle">フロント遷移デモ</p>
            </div>
          </div>
          <nav className="nav">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className="nav-link">
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/entry" element={<EntryFlowPage />} />
            <Route path="/events" element={<EventFlowPage />} />
            <Route path="/roles" element={<RoleFlowPage />} />
            <Route path="/nft-actions" element={<NftActionsPage />} />
            <Route path="/token-usage" element={<TokenUsagePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

function NotFound() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>ページが見つかりません</h1>
        <p>サイドバーから目的の画面に戻ってください。</p>
      </header>
    </div>
  )
}

export default App
