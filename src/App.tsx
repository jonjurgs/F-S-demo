import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Nav } from './components/Nav'
import { JoinModal } from './components/JoinModal'
import { DemoGuide } from './components/DemoGuide'
import { DemoProvider } from './state'
import { ArticlePage } from './pages/Article'
import { ExplorePage } from './pages/Explore'
import { OutingPage } from './pages/Outing'
import { CreateOutingPage } from './pages/CreateOuting'
import { ProfilePage } from './pages/Profile'
import { FollowersEmailPage, MemberEmailPage } from './pages/Email'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Shell() {
  const { pathname } = useLocation()
  const isEmail = pathname.startsWith('/email')
  return (
    <div className={`app ${pathname === '/map' ? 'app-map' : ''}`}>
      <ScrollTop />
      {!isEmail && <Nav />}
      <Routes>
        <Route path="/" element={<ArticlePage />} />
        <Route path="/map" element={<ExplorePage />} />
        <Route path="/outing/:id" element={<OutingPage />} />
        <Route path="/create" element={<Navigate to="/create/1" replace />} />
        <Route path="/create/:step" element={<CreateOutingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/email" element={<MemberEmailPage />} />
        <Route path="/email/followers" element={<FollowersEmailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <JoinModal />
      <DemoGuide />
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <DemoProvider>
        <Shell />
      </DemoProvider>
    </HashRouter>
  )
}
