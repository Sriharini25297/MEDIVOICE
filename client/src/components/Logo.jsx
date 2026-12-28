import { HeartPulse } from 'lucide-react'

export default function Logo({ size = 34, textSize = 'text-2xl' }) {
  return (
    <div className="flex items-center gap-2">
      <HeartPulse style={{ color: '#E8446D' }} size={size} />
      <span className={`${textSize} font-extrabold`} style={{ color: '#E8446D' }}>
        MediVoice
      </span>
    </div>
  )
}