"use client"

import "./link-table.scss"

const API_URL = import.meta.env.VITE_API_URL 
// || "http://localhost:5001"

export default function LinkTable({ links, onDelete, onViewStats }) {
  const copyToClipboard = (code) => {
    const url = `${API_URL}/${code}`
    navigator.clipboard.writeText(url)
  }

  const formatDate = (date) => {
    if (!date) return "Never"
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="table-wrapper card">
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Original URL</th>
              <th>Clicks</th>
              <th>Last Clicked</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {links.map((link) => (
              <tr key={link._id}>
                <td className="code-cell">
                  <code>{link.code}</code>
                </td>
                <td className="url-cell" title={link.url}>
                  {link.url}
                </td>
                <td className="clicks-cell">{link.clicks}</td>
                <td className="date-cell">{formatDate(link.lastClicked)}</td>
                <td className="actions-cell">
                  <button
                    className="btn btn-secondary btn-small"
                    onClick={() => copyToClipboard(link.code)}
                    title="Copy short link"
                  >
                    Copy
                  </button>
                  <button className="btn btn-secondary btn-small" onClick={() => onViewStats("stats", link.code)}>
                    Stats
                  </button>
                  <button className="btn btn-danger btn-small" onClick={() => onDelete(link.code)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
