"use client"

import { useState, useEffect } from "react"
import LinkForm from "../components/LinkForm"
import LinkTable from "../components/LinkTable"
import "./dashboard.scss"

const API_URL = import.meta.env.VITE_API_URL 
// || "http://localhost:5001"

export default function Dashboard({ onViewStats }) {
  const [links, setLinks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const fetchLinks = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(`${API_URL}/api/links`)
      if (!res.ok) throw new Error("Failed to fetch links")
      const data = await res.json()
      setLinks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLinks()
  }, [])

  const handleAddLink = async (url, customCode) => {
    try {
      setError(null)
      setSuccess(null)

      const res = await fetch(`${API_URL}/api/links`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, ...(customCode && { code: customCode }) }),
      })

      if (res.status === 409) {
        setError("Code already exists. Try another one.")
        return
      }

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to create link")
      }

      const newLink = await res.json()
      setLinks([newLink, ...links])
      setSuccess(`Link created: ${newLink.code}`)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDeleteLink = async (code) => {
    if (!confirm("Delete this link? Redirects will no longer work.")) return

    try {
      setError(null)
      const res = await fetch(`${API_URL}/api/links/${code}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete link")

      setLinks(links.filter((l) => l.code !== code))
      setSuccess("Link deleted successfully")
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h2>Link Manager</h2>
            <p className="subtitle">Create, manage, and track your shortened URLs</p>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <LinkForm onAddLink={handleAddLink} />

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading links...</p>
          </div>
        ) : links.length === 0 ? (
          <div className="card">
            <div className="empty-state">
              <div className="empty-icon">🔗</div>
              <h3>No links yet</h3>
              <p>Create your first shortened link using the form above</p>
            </div>
          </div>
        ) : (
          <LinkTable links={links} onDelete={handleDeleteLink} onViewStats={onViewStats} />
        )}
      </div>
    </div>
  )
}
