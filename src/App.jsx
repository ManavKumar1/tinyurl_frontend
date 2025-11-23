"use client"

import { useState, useEffect } from "react"
import Header from "./components/Header"
import Dashboard from "./pages/Dashboard"
import Stats from "./pages/Stats"
import "./styles/layout.scss"

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [statsCode, setStatsCode] = useState(null)

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash.startsWith("code/")) {
      const code = hash.replace("code/", "")
      setStatsCode(code)
      setCurrentPage("stats")
    } else {
      setCurrentPage("dashboard")
    }
  }, [])

  const handleNavigate = (page, code = null) => {
    if (page === "stats") {
      window.location.hash = `code/${code}`
      setStatsCode(code)
    } else {
      window.location.hash = ""
      setCurrentPage("dashboard")
    }
    setCurrentPage(page)
  }

  return (
    <div className="app">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="main-content">
        {currentPage === "dashboard" ? (
          <Dashboard onViewStats={handleNavigate} />
        ) : (
          <Stats code={statsCode} onBack={() => handleNavigate("dashboard")} />
        )}
      </main>
    </div>
  )
}

export default App
