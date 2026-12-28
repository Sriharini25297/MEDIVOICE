import { useAuth } from '../context/AuthContext'

export default function HomePlaceholder() {
  const { user } = useAuth()
  return (
    <div className="mv-card p-8">
      <h1 className="mv-title">Welcome, {user.name}</h1>
      <p className="mv-subtitle capitalize">You are logged in as {user.role}.</p>
    </div>
  )
}