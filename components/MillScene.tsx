const INK = '#33271a'
const SACK = '#cdb07a'

function Sack({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}`}>
      <path d="M-34 0Q-44-32-32-66Q-22-78-12-80L-16-96Q0-88 16-96L12-80Q24-78 33-66Q42-30 34 0Q0 6-34 0Z" fill={SACK} />
      <path d="M-13-80Q0-75 13-80" fill="none" stroke="#a3341f" strokeWidth="4" />
      <path d="M-24-56Q-29-30-24-10M22-60Q14-44 20-30" fill="none" strokeWidth="1.5" opacity=".6" />
    </g>
  )
}

export default function MillScene({ alt, className }: { alt: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 640 480"
      role="img"
      aria-label={alt}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* Ngoài cửa: trời, hàng cây, đồng lúa */}
      <g stroke="none">
        <rect x="40" y="20" width="560" height="380" fill="#cfdcd2" />
        <path d="M40 222Q70 196 104 212Q140 184 176 208Q220 194 256 212Q320 190 370 210Q420 188 470 210Q520 192 600 214V250H40Z" fill="#6d8a5e" />
        <rect x="40" y="236" width="560" height="164" fill="#d9ab45" />
        <path d="M40 262H600V276H40ZM40 306H600V326H40Z" fill="#c5923a" />
      </g>
      {/* Cây dừa */}
      <g fill="none" stroke="#4d6b45" strokeWidth="7">
        <path d="M526 236Q520 170 534 112" stroke="#7a5b3a" />
        <path d="M534 112Q508 92 486 116M534 112Q504 110 496 140M534 112Q536 82 566 84M534 112Q562 104 580 126M534 112Q556 122 560 148M534 112Q518 86 500 84" />
      </g>
      {/* Bông lúa gần cửa */}
      <g fill="none" stroke="#a5762a" strokeWidth="2.5">
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} d={`M${56 + i * 26} 400q-2-34 ${i % 2 ? 9 : -9}-50`} />
        ))}
      </g>

      {/* Khung cửa gỗ. Nền xi măng (từ y=400) do Hero vẽ, chạy hết bề ngang trang */}
      <g fill="#6d4a2c">
        <rect x="24" y="14" width="22" height="392" />
        <rect x="594" y="14" width="22" height="392" />
        <rect x="10" y="4" width="620" height="24" />
      </g>

      {/* Dây curoa */}
      <path d="M126 311L262 246M134 401L270 310" strokeWidth="6" />

      {/* Đầu máy nổ */}
      <g>
        <path d="M74 424V408H196V424Z" fill="#6d4a2c" />
        <rect x="84" y="326" width="104" height="82" rx="6" fill="#a3341f" />
        <rect x="96" y="302" width="58" height="24" fill="#7d7a6f" />
        <path d="M172 326V282H190" fill="none" strokeWidth="8" />
        <path d="M168 346H180M168 358H180M168 370H180" />
      </g>
      <g className="flywheel">
        <circle cx="130" cy="356" r="45" fill="#4b4a44" />
        <circle cx="130" cy="356" r="32" fill="#9c9a8f" />
        <path d="M130 324V388M98 356H162" strokeWidth="7" />
        <circle cx="130" cy="356" r="8" fill="#e3b23c" />
      </g>

      {/* Máy xay */}
      <g>
        <path d="M270 330L258 430M392 330L404 430M264 384H398" strokeWidth="11" />
        <path d="M242 82H420L366 178H296Z" fill="#3c7a61" />
        <path d="M242 82Q286 52 330 60Q380 54 420 82Z" fill="#d9ab45" />
        <rect x="262" y="178" width="138" height="154" rx="6" fill="#2b5a48" />
        <rect x="286" y="198" width="90" height="42" rx="3" fill="#efeadb" />
        <path d="M331 232V212M331 222Q318 220 317 208Q330 208 331 222M331 222Q344 220 345 208Q332 208 331 222" fill="#d9ab45" strokeWidth="2" />
        <path d="M322 262H386M322 276H386M322 290H386" />
        <path d="M400 270L456 318V346L400 312Z" fill="#3c7a61" />
      </g>
      <g className="flywheel">
        <circle cx="266" cy="278" r="32" fill="#4b4a44" />
        <path d="M266 254V302M242 278H290" stroke="#9c9a8f" strokeWidth="6" />
        <circle cx="266" cy="278" r="6" fill="#e3b23c" />
      </g>

      {/* Gạo chảy xuống thúng */}
      <path d="M444 330Q462 352 460 396H474Q476 344 456 322Z" fill="#fbf8ee" strokeWidth="2" />
      <path d="M422 398Q466 362 512 398Z" fill="#fbf8ee" />
      <path d="M412 398H522Q518 432 496 444H438Q416 432 412 398Z" fill="#b98a4a" />
      <path d="M418 414H516M428 432H506M440 400L446 442M467 400V442M494 400L488 442" strokeWidth="1.5" />
      <path d="M410 398H524" strokeWidth="6" stroke="#6d4a2c" />

      {/* Bao lúa */}
      <Sack x={572} y={380} flip />
      <Sack x={544} y={456} />
      <Sack x={596} y={462} flip />
    </svg>
  )
}
