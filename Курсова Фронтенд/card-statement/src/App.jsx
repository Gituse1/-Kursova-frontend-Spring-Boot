import { useState } from 'react'
import { useToast } from './hooks/useToast'
import { useAuth } from './hooks/useAuth'
import { ToastContainer } from './components/Toast'
import { Sidebar } from './components/Sidebar'
import AuthPage from './pages/AuthPage'
import CardsPage from './pages/CardsPage'
import TransactionsPage from './pages/TransactionsPage'
import StatementPage from './pages/StatementPage'
import HistoryPage from './pages/HistoryPage'
import ProfilePage from './pages/ProfilePage'
import StatsPage from './pages/StatsPage'

export default function App() {
  const { user, authed, handleLogin, handleRegister, handleLogout } = useAuth()
  const [page, setPage] = useState('cards')
  const [selectedCard, setSelectedCard] = useState(null)
  const { toasts, add: toast } = useToast()

  const handleSelectCard = (card) => {
    setSelectedCard(card)
    setPage('transactions')
  }

  const logout = () => {
    handleLogout()
    setPage('cards')
    setSelectedCard(null)
  }

  if (!authed) return (
    <>
      <AuthPage onLogin={handleLogin} onRegister={handleRegister} toast={toast} />
      <ToastContainer toasts={toasts} />
    </>
  )

  const renderPage = () => {
    switch (page) {
      case 'cards':
        return <CardsPage onSelectCard={handleSelectCard} toast={toast} />
      case 'transactions':
        return selectedCard
        ? <TransactionsPage card={selectedCard} onBack={() => setPage('cards')} onStatement={() => setPage('statement')} onStats={() => setPage('stats')} toast={toast} />
        : null
      case 'statement':
        return selectedCard
          ? <StatementPage card={selectedCard} onBack={() => setPage('transactions')} onHistoryView={() => setPage('history')} toast={toast} />
          : null
      case 'history':
        return selectedCard
          ? <HistoryPage card={selectedCard} onBack={() => setPage('statement')} toast={toast} />
          : null
      case 'profile':
        return <ProfilePage user={user} toast={toast} />
      case 'stats':
         return selectedCard
          ? <StatsPage card={selectedCard} onBack={() => setPage('transactions')} toast={toast} />
          : null
      default:
        return null
    }
  }

  return (
    <div className="app">
      <Sidebar
        page={page}
        setPage={setPage}
        selectedCard={selectedCard}
        user={user}
        onLogout={logout}
      />
      <div className="main">
        {renderPage()}
      </div>
      <ToastContainer toasts={toasts} />
    </div>
  )
}