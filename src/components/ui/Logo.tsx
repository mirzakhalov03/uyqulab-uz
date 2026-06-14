import { Link } from 'react-router-dom'

/** UyquLab wordmark + bed-arc mark. `tone="light"` for dark backgrounds. */
export function Logo({
  className = '',
  tone = 'dark',
}: {
  className?: string
  tone?: 'dark' | 'light'
}) {
  const fill = tone === 'light' ? '#5CC6F2' : '#2B52D6'
  return (
    <Link
      to="/"
      className={`flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight ${
        tone === 'light' ? 'text-white' : 'text-ink'
      } ${className}`}
    >
      <svg viewBox="0 0 100 92" aria-hidden="true" className="h-[34px] w-[37px] flex-none">
        <path d="M16 50a34 34 0 0 1 68 0Z" fill={fill} />
        <rect x="20" y="58" width="60" height="8" rx="4" fill={fill} />
        <rect x="30" y="70" width="46" height="8" rx="4" fill={fill} />
        <rect x="22" y="82" width="34" height="8" rx="4" fill={fill} />
      </svg>
      Uyqu<span className={tone === 'light' ? 'text-sky' : 'text-blue'}>Lab</span>
    </Link>
  )
}
