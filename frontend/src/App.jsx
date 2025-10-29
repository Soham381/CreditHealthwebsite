import React, { useEffect, useState } from 'react'
import Input from './components/Input'
import Button from './components/Button'
import Alert from './components/Alert'
import ThemeToggle from './components/ThemeToggle'

const BACKEND = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export default function App() {
  // theme state
  const [theme, setTheme] = useState(() => localStorage.getItem('ch_theme') || 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('ch_theme', theme)
  }, [theme])

  const [status, setStatus] = useState('loading')
  const [payload, setPayload] = useState(null)

  // Auth state
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ch_user')) || null
    } catch { return null }
  })
  const [token, setToken] = useState(() => localStorage.getItem('ch_token') || '')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('') // 'success' | 'error'
  const [authLoading, setAuthLoading] = useState(false)

  // Validation state
  const [authErrors, setAuthErrors] = useState({})

  // Prediction form state
  const [creditUtilization, setCreditUtilization] = useState(50)
  const [missedPayments, setMissedPayments] = useState(0)
  const [predictionResult, setPredictionResult] = useState(null)
  const [predLoading, setPredLoading] = useState(false)
  const [predErrors, setPredErrors] = useState({})

  useEffect(() => {
    fetch(`${BACKEND}/`)
      .then(r => r.json())
      .then(j => {
        setStatus('ok')
        setPayload(j)
      })
      .catch(err => {
        setStatus('error')
        setPayload({ message: err.message })
      })
  }, [])

  // Small helper to show messages
  function showMessage(text, type = 'success', timeout = 6000) {
    setMessage(text)
    setMessageType(type)
    if (timeout > 0) setTimeout(() => setMessage(''), timeout)
  }

  // Validation helpers
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  function validateAuthForm() {
    const errs = {}
    if (!email || !emailRegex.test(email)) errs.email = 'Valid email is required'
    if (!password || password.length < 6) errs.password = 'Password must be at least 6 characters'
    setAuthErrors(errs)
    return Object.keys(errs).length === 0
  }

  function validatePredictionForm() {
    const errs = {}
    if (Number.isNaN(Number(creditUtilization)) || creditUtilization < 0 || creditUtilization > 100) {
      errs.creditUtilization = 'Enter a number between 0 and 100'
    }
    if (!Number.isInteger(Number(missedPayments)) || missedPayments < 0) {
      errs.missedPayments = 'Enter a valid non-negative whole number'
    }
    setPredErrors(errs)
    return Object.keys(errs).length === 0
  }

  // Auth handlers
  async function handleLogin(e) {
    e.preventDefault()
    setMessage('')
    if (!validateAuthForm()) return showMessage('Fix validation errors', 'error')
    setAuthLoading(true)
    try {
      const res = await fetch(`${BACKEND}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.message || 'Login failed')
      setToken(json.token)
      setUser(json.user)
      localStorage.setItem('ch_token', json.token)
      localStorage.setItem('ch_user', JSON.stringify(json.user))
      showMessage('Logged in', 'success')
    } catch (err) {
      showMessage(err.message || 'Login failed', 'error')
    } finally {
      setAuthLoading(false)
    }
  }

  async function handleRegister(e) {
    e.preventDefault()
    setMessage('')
    if (!validateAuthForm()) return showMessage('Fix validation errors', 'error')
    setAuthLoading(true)
    try {
      const res = await fetch(`${BACKEND}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name: email.split('@')[0] })
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.message || 'Register failed')
      setToken(json.token)
      setUser(json.user)
      localStorage.setItem('ch_token', json.token)
      localStorage.setItem('ch_user', JSON.stringify(json.user))
      showMessage('Registered and logged in', 'success')
    } catch (err) {
      showMessage(err.message || 'Register failed', 'error')
    } finally {
      setAuthLoading(false)
    }
  }

  function handleLogout() {
    setToken('')
    setUser(null)
    localStorage.removeItem('ch_token')
    localStorage.removeItem('ch_user')
    showMessage('Logged out', 'success')
  }

  // Prediction handler
  async function handlePredict(e) {
    e.preventDefault()
    setPredictionResult(null)
    setMessage('')
    if (!validatePredictionForm()) return showMessage('Fix validation errors', 'error')
    setPredLoading(true)
    try {
      const body = {
        data: {
          creditUtilization,
          missedPayments
        }
      }
      const res = await fetch(`${BACKEND}/api/prediction`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(body)
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.message || 'Prediction failed')
      setPredictionResult(json)
      showMessage('Prediction received', 'success')
    } catch (err) {
      showMessage(err.message || 'Prediction failed', 'error')
    } finally {
      setPredLoading(false)
    }
  }

  return (
    <div className={`app min-h-screen ${theme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <div className="max-w-4xl mx-auto p-6">
        <header className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">CreditHealth</h1>
            <p className="text-slate-500 dark:text-slate-300">AI-powered Credit Score Tracker & Financial Health Assistant</p>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </header>

        <main>
          <section className="status mb-6">
            <h2 className="text-xl font-semibold">Backend status: {status}</h2>
            <pre className="bg-white dark:bg-slate-800 p-4 rounded-md shadow-sm mt-2">{JSON.stringify(payload, null, 2)}</pre>
          </section>

          {message && (
            <Alert type={messageType}>{message}</Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="">
              <h2 className="text-xl font-semibold">Authentication</h2>
              {user ? (
                <div className="flex items-center gap-4 mt-3">
                  <p>Signed in as <strong>{user.email}</strong></p>
                  <Button onClick={handleLogout}>Log out</Button>
                </div>
              ) : (
                <form onSubmit={handleLogin} className="grid gap-3 mt-3">
                  <Input ariaLabel="Email" value={email} onChange={e => { setEmail(e.target.value); if (authErrors.email) validateAuthForm(); }} placeholder="Email" type="email" disabled={authLoading} error={authErrors.email} />

                  <Input ariaLabel="Password" value={password} onChange={e => { setPassword(e.target.value); if (authErrors.password) validateAuthForm(); }} placeholder="Password" type="password" disabled={authLoading} error={authErrors.password} />

                  <div className="flex gap-3">
                    <Button type="submit" loading={authLoading} loadingText="Logging in…">Log in</Button>
                    <Button type="button" onClick={handleRegister} loading={authLoading} loadingText="Registering…" className="bg-white text-slate-900 border">Register</Button>
                  </div>
                </form>
              )}
            </section>

            <section>
              <h2 className="text-xl font-semibold">Ask prediction</h2>
              <form onSubmit={handlePredict} className="grid gap-3 mt-3">
                <div>
                  <label className="block text-sm font-medium">Credit utilization (%)</label>
                  <Input ariaLabel="Credit utilization" type="number" value={creditUtilization} onChange={e => { setCreditUtilization(Number(e.target.value)); if (predErrors.creditUtilization) validatePredictionForm(); }} min={0} max={100} disabled={predLoading} error={predErrors.creditUtilization} />
                </div>

                <div>
                  <label className="block text-sm font-medium">Missed payments (last 6 months)</label>
                  <Input ariaLabel="Missed payments" type="number" value={missedPayments} onChange={e => { setMissedPayments(Number(e.target.value)); if (predErrors.missedPayments) validatePredictionForm(); }} min={0} disabled={predLoading} error={predErrors.missedPayments} />
                </div>

                <div>
                  <Button type="submit" loading={predLoading} loadingText="Predicting…">Get prediction</Button>
                </div>
              </form>

              {predictionResult && (
                <div className="mt-4 bg-white dark:bg-slate-800 p-4 rounded-md shadow-sm">
                  <h3 className="font-semibold">Prediction</h3>
                  <pre className="mt-2 text-sm text-slate-700 dark:text-slate-200">{JSON.stringify(predictionResult, null, 2)}</pre>
                </div>
              )}
            </section>
          </div>

          <footer className="mt-8 text-sm text-slate-600 dark:text-slate-400">Frontend talking to: <code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">{BACKEND}</code></footer>
        </main>
      </div>
    </div>
  )
}
