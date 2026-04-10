import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import './App.css'

function App() {
  const [text, setText] = useState('https://example.com')
  const [size, setSize] = useState(300)
  const [qrSrc, setQrSrc] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    generateQr()
  }, [text, size])

  async function generateQr() {
    setLoading(true)
    try {
      const dataUrl = await QRCode.toDataURL(text || ' ', {
        width: size,
        margin: 2,
        color: {
          dark: '#111827',
          light: '#ffffff',
        },
      })
      setQrSrc(dataUrl)
      setError('')
    } catch (err) {
      setError('Unable to generate QR code. Please try again.')
      setQrSrc('')
    } finally {
      setLoading(false)
    }
  }

  function handleDownload() {
    if (!qrSrc) return
    const link = document.createElement('a')
    link.href = qrSrc
    link.download = 'qr-code.png'
    link.click()
  }

  return (
    <main className="app-shell">
      <section className="card hero-card">
        <div className="brand">QR Code Generator</div>
        <p className="description">
          Create a custom QR code instantly from any text or link. Enter your
          content below, adjust the size, and download the result.
        </p>

        <div className="form-grid">
          <label>
            Text or URL
            <input
              type="text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Enter a URL, message, or other text"
            />
          </label>

          <label>
            QR Code size
            <div className="range-group">
              <input
                type="range"
                min="180"
                max="520"
                step="10"
                value={size}
                onChange={(event) => setSize(Number(event.target.value))}
              />
              <span>{size}px</span>
            </div>
          </label>
        </div>

        <div className="actions">
          <button className="primary-button" type="button" onClick={generateQr} disabled={loading}>
            {loading ? 'Generating…' : 'Generate QR Code'}
          </button>
          <button className="secondary-button" type="button" onClick={handleDownload} disabled={!qrSrc || loading}>
            Download PNG
          </button>
        </div>
      </section>

      <section className="card preview-card">
        <div className="preview-header">
          <h2>Live preview</h2>
          <p>Scan this QR with your phone camera or download it for sharing.</p>
        </div>

        {error ? <p className="error">{error}</p> : null}

        <div className="preview-box">
          {loading ? (
            <div className="spinner" aria-label="Loading QR code"></div>
          ) : qrSrc ? (
            <img src={qrSrc} alt="Generated QR code" />
          ) : (
            <p className="empty-state">Enter text to generate a QR code.</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
