import type { CSSProperties } from 'react'

interface BlobProps {
  className?: string
  style?: CSSProperties
}

export function BlobA({ className, style }: BlobProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M300,80 C370,100 410,180 380,270 C350,360 240,400 160,370 C80,340 20,260 40,170 C60,80 130,20 210,30 C260,37 280,65 300,80Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function BlobB({ className, style }: BlobProps) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M220,40 C270,70 290,140 260,200 C230,260 150,290 90,260 C30,230 10,150 40,90 C70,30 140,0 190,20 C205,25 215,34 220,40Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function BlobC({ className, style }: BlobProps) {
  return (
    <svg
      viewBox="0 0 350 350"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M180,20 C250,10 330,60 340,140 C350,220 300,310 220,330 C140,350 50,300 20,220 C-10,140 30,40 100,20 C130,12 158,23 180,20Z"
        fill="currentColor"
      />
    </svg>
  )
}
