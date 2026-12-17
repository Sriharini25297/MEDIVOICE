import { useEffect, useState } from 'react'
import axios from 'axios'

export default function App() {
  const [message, setMessage] = useState('Checking server...')

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/health`)
      .then((res) => setMessage(res.data.message))
      .catch(() => setMessage('Cannot reach the server'))
  }, [])

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
      <div className="card bg-base-100 shadow-sm border border-base-300 w-full max-w-sm">
        <div className="card-body items-center text-center">
          <h1 className="text-2xl font-bold text-primary">MediVoice</h1>
          <p>{message}</p>
          <button className="btn btn-primary mt-2">Test button</button>
        </div>
      </div>
    </div>
  )
}