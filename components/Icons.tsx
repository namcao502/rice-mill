import type { ReactNode } from 'react'
import type { ServiceIconName } from '@/lib/content'

function Drawing({ children, stroke = '#33271a' }: { children: ReactNode; stroke?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke={stroke}
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {children}
    </svg>
  )
}

const drawings: Record<ServiceIconName, ReactNode> = {
  mill: (
    <>
      <path d="M13 50V60M39 50V60" strokeWidth="4" />
      <path d="M4 6H48L36 22H16Z" fill="#b8321f" />
      <rect x="18" y="22" width="16" height="6" fill="#75695a" />
      <rect x="8" y="28" width="36" height="24" fill="#75695a" />
      <circle cx="18" cy="40" r="6" fill="#a5a295" />
      <path d="M30 36H38M30 42H38" />
      <path d="M44 38L52 43V48L44 46Z" fill="#75695a" />
      <path d="M42 53H62Q60 61 56 61H48Q44 61 42 53Z" fill="#d1281b" />
    </>
  ),
  paddy: (
    <>
      <path d="M14 60Q22 30 46 12" />
      {[[22, 38], [28, 29], [36, 20]].map(([x, y]) => (
        <g key={x} fill="#d9ab45">
          <path d={`M${x} ${y}q-12-2-12-13q11 2 12 13z`} />
          <path d={`M${x} ${y + 2}q12 5 18-5q-10-6-18 5z`} />
        </g>
      ))}
      <path d="M46 12q-2-8 6-10q5 7-6 10z" fill="#d9ab45" />
      <path d="M16 54Q30 46 44 54Q30 62 16 54Z" fill="#6d8a5e" />
    </>
  ),
  sack: (
    <>
      <path d="M14 58Q6 36 16 22L25 17L22 6Q32 11 42 6L39 17L48 22Q58 36 50 58Q32 62 14 58Z" fill="#a94f47" />
      <path d="M24 17Q32 21 40 17" stroke="#e3b23c" strokeWidth="4" />
      <path d="M22 46Q32 30 42 46Z" fill="#fbf8ee" />
    </>
  ),
  store: (
    <>
      <path d="M10 26V58H54V26" fill="#efeadb" />
      <path d="M4 28L32 6L60 28Z" fill="#9c9a8f" />
      <path d="M22 27V19M32 27V11M42 27V19" />
      <path d="M18 58Q14 46 22 42Q30 46 27 58ZM37 58Q34 46 42 42Q50 46 46 58ZM27 46Q25 36 32 32Q39 36 37 46Z" fill="#a94f47" />
    </>
  ),
  cart: (
    <>
      <path d="M24 42V30Q22 20 30 20Q36 20 34 30V42Z" fill="#a94f47" />
      <path d="M36 42V32Q34 22 42 22Q50 22 48 32V42Z" fill="#a94f47" />
      <path d="M4 26L14 42H58V48H14" fill="#6d4a2c" />
      <circle cx="36" cy="50" r="10" fill="#9c9a8f" />
      <path d="M36 40V60M26 50H46" />
    </>
  ),
}

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  return <Drawing>{drawings[name]}</Drawing>
}

const contactDrawings = {
  phone: (
    <path d="M14 8L24 6L30 20L23 26Q28 36 38 41L44 34L58 40L56 50Q53 57 45 56Q12 50 8 19Q7 11 14 8Z" strokeWidth="4" />
  ),
  place: (
    <>
      <path d="M32 58Q12 38 12 25A20 19 0 0 1 52 25Q52 38 32 58Z" strokeWidth="4" />
      <circle cx="32" cy="25" r="7" strokeWidth="4" />
    </>
  ),
  clock: (
    <>
      <circle cx="32" cy="32" r="25" strokeWidth="4" />
      <path d="M32 16V32L43 39" strokeWidth="4" />
    </>
  ),
}

/** Nét vàng, dùng trên nền sơn xanh. */
export function ContactIcon({ name }: { name: keyof typeof contactDrawings }) {
  return (
    <span data-testid="contact-icon" className="block size-7 shrink-0">
      <Drawing stroke="#e3b23c">{contactDrawings[name]}</Drawing>
    </span>
  )
}
