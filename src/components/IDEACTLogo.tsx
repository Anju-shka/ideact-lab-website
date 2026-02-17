
interface IDEACTLogoProps {
  className?: string
  showText?: boolean
  size?: 'small' | 'medium' | 'large'
}

export default function IDEACTLogo({ className = '', showText = true, size = 'medium' }: IDEACTLogoProps) {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }

  const textSizeClasses = {
    small: 'text-sm',
    medium: 'text-lg',
    large: 'text-xl'
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${sizeClasses[size]} flex-shrink-0`}>
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path
            d="M20 20 L20 100 L100 100 L100 20 L85 20 L85 15 L75 15 L75 20 L20 20 Z"
            fill="none"
            stroke="#1e40af"
            strokeWidth="3"
          />
          
          <rect x="25" y="75" width="70" height="15" fill="#22c55e" />
          <rect x="25" y="60" width="70" height="15" fill="#eab308" />
          <rect x="25" y="45" width="70" height="15" fill="#3b82f6" />
          
          <circle cx="90" cy="30" r="12" fill="#f97316" />
          <circle cx="90" cy="30" r="6" fill="#1e40af" />
          
          <circle cx="30" cy="35" r="3" fill="#22c55e" />
          <circle cx="45" cy="30" r="2.5" fill="#f97316" />
          <circle cx="60" cy="32" r="2" fill="#3b82f6" />
          <circle cx="75" cy="28" r="2.5" fill="#1e40af" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className={`font-bold text-blue-800 ${textSizeClasses[size]}`}>
            IDEACT
          </div>
          <div className={`font-semibold text-blue-800 ${size === 'small' ? 'text-xs' : 'text-sm'}`}>
            LABORATORI I POLITIKAVE INOVATIVE
          </div>
        </div>
      )}
    </div>
  )
}
