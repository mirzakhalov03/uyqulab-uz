import { Link } from 'react-router-dom'

/**
 * UyquLab brand logo (sunrise-over-waves mark + wordmark + tagline).
 * Uses the artwork from UyquLab_sayt_homaki.html.
 * `tone="light"` swaps to the white version for dark backgrounds.
 */
export function Logo({
  className = '',
  tone = 'dark',
}: {
  className?: string
  tone?: 'dark' | 'light'
}) {
  const src = tone === 'light' ? '/logo-light.png' : '/logo.png'
  return (
    <Link to="/" className={`inline-flex items-center ${className}`} aria-label="UyquLab">
      <img src={src} alt="UyquLab" className="h-9 w-auto" />
    </Link>
  )
}
