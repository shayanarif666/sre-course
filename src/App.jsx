import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import WeekIntro, { TopicContent } from './components/WeekContent'
import { getWeekById } from './data/courseContent'

function Dashboard() {
  const [activeWeek, setActiveWeek] = useState('week-01')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const week = getWeekById(activeWeek)

  const handleWeekSelect = (weekId) => {
    setActiveWeek(weekId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!week) return null

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-sre-bg">
      <Sidebar
        activeWeek={activeWeek}
        onWeekSelect={handleWeekSelect}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col lg:ml-72">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          weekTitle={week.label}
        />

        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-4 lg:px-5 lg:py-5">
          <div className="w-full">
            <WeekIntro week={week} />

            <section>
              <h2 className="heading-primary-md mb-1">Detailed Content</h2>
              <p className="mb-8 text-sm text-gray-500 dark:text-sre-muted">
                Roman Urdu with English below each paragraph
              </p>

              {week.topics.map((topic) => (
                <TopicContent key={topic.id} topic={topic} />
              ))}
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}

export default App
