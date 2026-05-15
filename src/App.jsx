import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function App() {
  const [message, setMessage] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message))
  }, [])

  return (
    <main className="app">
      <h1>Mini-curso React</h1>
      <p className="subtitle">Front-end conectado ao back-end</p>

      {error && <p className="error">Erro ao conectar com a API: {error}</p>}
      {!error && !message && <p>Carregando...</p>}
      {message && <p className="message">Resposta da API: <strong>{message}</strong></p>}
    </main>
  )
}

export default App
