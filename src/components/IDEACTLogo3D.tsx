import '../styles/IDEACTLogo3D.css'

interface IDEACTLogo3DProps {
  size?: 'small' | 'medium' | 'large'
  showText?: boolean
  variant?: 'default' | 'minimal'
}

export default function IDEACTLogo3D({ size = 'medium', showText = true, variant = 'default' }: IDEACTLogo3DProps) {
  const containerClass = [
    'ideact-logo-3d',
    `ideact-logo-3d--${variant}`,
    `ideact-logo-3d--${size}`
  ].join(' ')

  return (
    <div className={containerClass}>
      <div className="ideact-logo-3d__word">IDEACT</div>
      {showText && <div className="ideact-logo-3d__word">LAB</div>}
    </div>
  )
}
