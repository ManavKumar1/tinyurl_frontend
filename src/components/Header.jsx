"use client"

import "./header.scss"

export default function Header({ currentPage, onNavigate }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1>TinyLink</h1>
        <nav className="nav">
          <a
            href="#"
            className={`nav-link ${currentPage === "dashboard" ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault()
              onNavigate("dashboard")
            }}
          >
            Dashboard
          </a>
        </nav>
      </div>
    </header>
  )
}
