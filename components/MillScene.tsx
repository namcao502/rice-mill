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

/** Một máy: phễu inox, đầu máy đỏ có tay quay, thân inox, chân sắt chạm nền ở y=424. */
function MillUnit({ x, y, grain }: { x: number; y: number; grain: string }) {
  const foot = 424 - y
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M8 150V${foot}M84 150V${foot}`} strokeWidth="8" />
      <path d="M0 0H92L62 38H30Z" fill="#c9c7bc" />
      <path d="M12 0Q46-20 80 0Z" fill={grain} />
      <path d="M26 38H66L74 52V80H18V52Z" fill="#a3341f" />
      <path d="M18 62H2M2 54V70" strokeWidth="5" />
      <circle cx="46" cy="60" r="9" fill="#7c2716" />
      <rect x="0" y="80" width="92" height="72" fill="#aeaca1" />
      <rect x="50" y="90" width="32" height="26" fill="#dedbcf" strokeWidth="2" />
      <path d="M50 126H82M50 134H82M50 142H82" strokeWidth="2" />
    </g>
  )
}

/**
 * Dàn máy theo đúng đường đi của hạt lúa, từ trái sang phải:
 * sàng tạp chất -> gầu tải -> máy bóc vỏ trấu -> máy xát trắng -> thúng gạo.
 */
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
      {/* Vách gạch quét vôi */}
      <rect x="24" y="16" width="592" height="384" fill="#d6cdb6" stroke="none" />
      <path
        d="M60 70H104M104 70V92M70 178H120M84 178V200M176 120H222M200 120V142M330 62H380M352 62V84M410 96H444"
        stroke="#b3a88d"
        strokeWidth="2"
      />

      {/* Cửa mở ra đồng lúa */}
      <g stroke="none">
        <rect x="470" y="70" width="126" height="330" fill="#cfdcd2" />
        <path d="M470 226Q490 204 512 216Q540 196 562 214Q580 204 596 212V250H470Z" fill="#6d8a5e" />
        <rect x="470" y="240" width="126" height="160" fill="#d9ab45" />
        <path d="M470 264H596V276H470ZM470 304H596V320H470Z" fill="#c5923a" />
      </g>
      <g fill="none" stroke="#4d6b45" strokeWidth="6">
        <path d="M546 238Q540 184 550 142" stroke="#7a5b3a" />
        <path d="M550 142Q528 126 510 146M550 142Q524 142 518 166M550 142Q552 116 576 118M550 142Q574 136 588 156M550 142Q568 152 570 172M550 142Q538 120 522 118" />
      </g>
      <path d="M470 400V70H596V400" fill="none" stroke="#6d4a2c" strokeWidth="12" strokeLinecap="butt" />

      {/* Khung gỗ. Nền xi măng (từ y=400) do Hero vẽ, chạy hết bề ngang trang */}
      <g fill="#6d4a2c">
        <rect x="24" y="14" width="18" height="392" />
        <rect x="598" y="14" width="18" height="392" />
        <rect x="10" y="4" width="620" height="24" />
      </g>

      {/* Gầu tải: đưa lúa lên cao rồi đổ xuống máy bóc vỏ */}
      <path d="M284 66L356 116L346 138L284 98Z" fill="#8d8b80" />
      <rect x="236" y="70" width="46" height="352" fill="#9c9a8f" />
      <path d="M244 70V400" stroke="#c3c0b2" strokeWidth="5" />
      <path d="M236 170H282M236 270H282M236 366H282" strokeWidth="2" />
      <path d="M228 98V60Q228 42 259 42Q290 42 290 60V98Z" fill="#aeaca1" />
      <rect x="196" y="58" width="32" height="24" rx="4" fill="#2b5a48" />
      <path d="M204 58V82M212 58V82M220 58V82" strokeWidth="1.5" />
      <path d="M228 432V384H290V432Z" fill="#8d8b80" />

      {/* Máy sàng tạp chất */}
      <g>
        <path d="M60 400V434M168 400V434" strokeWidth="9" />
        <path d="M54 238H146L116 282H84Z" fill="#3a6f8f" />
        <path d="M64 238Q100 214 136 238Z" fill="#d9ab45" />
        <path d="M46 282H150L176 324V412H46Z" fill="#2f5f7e" />
        <path d="M150 282L176 324H132L112 282Z" fill="#c9c7bc" />
        <path d="M132 340L240 372V396L132 384Z" fill="#3a6f8f" />
        <path d="M146 344L236 371" stroke="#d9ab45" strokeWidth="7" />
        <path d="M158 356V382M180 362V385M202 369V388" strokeWidth="1.5" />
      </g>
      <g className="flywheel">
        <circle cx="86" cy="358" r="30" fill="#4b4a44" />
        <path d="M86 336V380M64 358H108" stroke="#9c9a8f" strokeWidth="6" />
        <circle cx="86" cy="358" r="6" fill="#e3b23c" />
      </g>

      {/* Máy bóc vỏ trấu trên chân cao, mô tơ kéo dây curoa bên dưới */}
      <MillUnit x={306} y={138} grain="#d9ab45" />
      <path d="M392 262L426 252" strokeWidth="18" />
      <path d="M392 262L426 252" stroke="#aeaca1" strokeWidth="12" />
      <path d="M302 266L322 384M346 262L366 382" strokeWidth="4" />
      <path d="M340 420V408H396V420Z" fill="#6d4a2c" />
      <rect x="344" y="364" width="54" height="46" rx="8" fill="#2b5a48" />
      <path d="M364 366V408M374 366V408M384 366V408" strokeWidth="2" />
      <g className="flywheel">
        <circle cx="324" cy="264" r="22" fill="#4b4a44" />
        <path d="M324 248V280M308 264H340" stroke="#9c9a8f" strokeWidth="5" />
        <circle cx="324" cy="264" r="5" fill="#e3b23c" />
      </g>
      <g className="flywheel">
        <circle cx="344" cy="386" r="22" fill="#4b4a44" />
        <path d="M344 370V402M328 386H360" stroke="#9c9a8f" strokeWidth="5" />
        <circle cx="344" cy="386" r="5" fill="#e3b23c" />
      </g>

      {/* Máy xát trắng, gạo chảy xuống thúng */}
      <MillUnit x={408} y={250} grain="#e9dcb8" />
      <path d="M500 344L528 366V384L500 372Z" fill="#aeaca1" />
      <path d="M520 374Q530 386 528 410H540Q542 384 528 366Z" fill="#fbf8ee" strokeWidth="2" />
      <path d="M496 414Q532 384 572 414Z" fill="#fbf8ee" />
      <path d="M486 414H582Q578 444 560 456H508Q490 444 486 414Z" fill="#b98a4a" />
      <path d="M492 429H576M500 444H568M512 416L517 454M534 416V454M556 416L551 454" strokeWidth="1.5" />
      <path d="M484 414H584" strokeWidth="6" stroke="#6d4a2c" />

      {/* Bao lúa */}
      <Sack x={598} y={464} flip />
    </svg>
  )
}
