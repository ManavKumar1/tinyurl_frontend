"use client"

import { useState, useEffect } from "react"
import "./stats.scss"

const API_URL = import.meta.env.VITE_API_URL 
// || "http://localhost:5001"

export default function Stats({ code, onBack }) {
  const [link, setLink] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchLink = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch(`${API_URL}/api/links/${code}`)
        if (!res.ok) throw new Error("Link not found")
        const data = await res.json()
        setLink(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchLink()
  }, [code])

  const copyToClipboard = () => {
    const url = `${window.location.origin}/${code}`
    navigator.clipboard.writeText(url)
  }

  const formatDate = (date) => {
    if (!date) return "Never clicked"
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  if (error) {
    return (
      <div className="stats">
        <div className="container">
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
          <div className="alert alert-error">{error}</div>
        </div>
      </div>
    )
  }

  if (loading || !link) {
    return (
      <div className="stats">
        <div className="container">
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading stats...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="stats">
      <div className="container">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back
        </button>

        <div className="stats-header">
          <div>
            <h2>Link Stats</h2>
            <p className="subtitle">Details for /{code}</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card card">
            <div className="stat-label">Short Code</div>
            <div className="stat-value">{link.code}</div>
            <button className="btn btn-small btn-secondary" onClick={copyToClipboard}>
              Copy Link
            </button>
          </div>

          <div className="stat-card card">
            <div className="stat-label">Total Clicks</div>
            <div className="stat-value">{link.clicks}</div>
          </div>

          <div className="stat-card card">
            <div className="stat-label">Created</div>
            <div className="stat-value-small">{formatDate(link.createdAt)}</div>
          </div>

          <div className="stat-card card">
            <div className="stat-label">Last Clicked</div>
            <div className="stat-value-small">{formatDate(link.lastClicked)}</div>
          </div>
        </div>

        <div className="url-section card">
          <h3>Original URL</h3>
          <div className="url-box">
            <a href={link.url} target="_blank" rel="noopener noreferrer" className="break-all">
              {link.url}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
