"use client"

import { useState } from "react"
import "./link-form.scss"

export default function LinkForm({ onAddLink }) {
  const [url, setUrl] = useState("")
  const [customCode, setCustomCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [urlError, setUrlError] = useState("")
  const [codeError, setCodeError] = useState("")

  const validateUrl = (str) => {
    try {
      new URL(str)
      return true
    } catch {
      return false
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setUrlError("")
    setCodeError("")

    if (!url) {
      setUrlError("URL is required")
      return
    }

    if (!validateUrl(url)) {
      setUrlError("Please enter a valid URL (e.g., https://example.com)")
      return
    }

    if (customCode && !/^[A-Za-z0-9]{6,8}$/.test(customCode)) {
      setCodeError("Code must be 6-8 alphanumeric characters")
      return
    }

    setLoading(true)
    try {
      await onAddLink(url, customCode)
      setUrl("")
      setCustomCode("")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="link-form card" onSubmit={handleSubmit}>
      <h3>Create New Link</h3>

      <div className="form-group">
        <label htmlFor="url">Long URL</label>
        <input
          id="url"
          type="text"
          placeholder="https://example.com/very/long/url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value)
            setUrlError("")
          }}
          className={urlError ? "error" : ""}
        />
        {urlError && <div className="error-text">{urlError}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="code">Custom Code (optional)</label>
        <input
          id="code"
          type="text"
          placeholder="mycode (6-8 characters)"
          value={customCode}
          onChange={(e) => {
            setCustomCode(e.target.value.toUpperCase())
            setCodeError("")
          }}
          maxLength="8"
        />
        {codeError && <div className="error-text">{codeError}</div>}
        {customCode && !codeError && <div className="success-text">Code: /{customCode}</div>}
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading && <span className="spinner"></span>}
        {loading ? "Creating..." : "Create Link"}
      </button>
    </form>
  )
}
