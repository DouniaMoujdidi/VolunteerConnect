import { Link } from 'react-router-dom'

type BrandProps = {
  to?: string
  className?: string
}

export function Brand({ to = '/', className = 'text-lg font-extrabold tracking-tight' }: BrandProps) {
  return (
    <Link to={to} className={className}>
      <span className="text-[#1a7ad9]">Volunteer</span>Connect
    </Link>
  )
}
