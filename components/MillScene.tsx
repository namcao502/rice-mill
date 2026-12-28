const INK = '#33271a'
const WOOD = '#bda37c'
const WOOD_DARK = '#94795a'
const IRON = '#75695a'
const TOWER = '#8e9a94'
const SACK_RED = '#a94f47'
const PAINT_RED = '#b8321f'

/** Bao lúa đỏ nằm chồng ở góc kho. */
function LyingSack({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M4 6Q36-6 70 5Q80 22 70 41Q36 48 4 41Q-6 22 4 6Z" fill={SACK_RED} />
      <path d="M14 14Q26 20 22 32M56 12Q50 22 58 34" fill="none" strokeWidth="1.5" opacity=".6" />
    </g>
  )
}

/** Giấy đỏ dán Tết. */
function TetPaper({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  return (
    <g strokeWidth="1.5">
      <path d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`} fill="#c9281c" />
      <circle cx={x} cy={y} r={r / 3} fill="#e3b23c" stroke="none" />
    </g>
  )
}

/** Thanh gỗ nối hai điểm. */
function Beam({ from, to, width = 13 }: { from: [number, number]; to: [number, number]; width?: number }) {
  const [x1, y1] = from
  const [x2, y2] = to
  const length = Math.hypot(x2 - x1, y2 - y1)
  // Nét viền dài hơn lõi gỗ 2.5 ở mỗi đầu để hai đầu thanh cũng có viền
  const ex = Math.round(((x2 - x1) / length) * 25) / 10
  const ey = Math.round(((y2 - y1) / length) * 25) / 10
  return (
    <g strokeLinecap="butt">
      <path d={`M${x1 - ex} ${y1 - ey}L${x2 + ex} ${y2 + ey}`} strokeWidth={width + 5} />
      <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={WOOD} strokeWidth={width} />
    </g>
  )
}

const sackRows = [
  { y: 402, xs: [462, 536] },
  { y: 358, xs: [450, 526] },
  { y: 314, xs: [462, 536] },
  { y: 270, xs: [450, 526] },
  { y: 226, xs: [470, 540] },
]

/**
 * Vẽ theo ảnh chụp cỗ máy thật của nhà máy: thùng sàng gỗ trên khung cao,
 * gầu tải hai ống sát mái, bánh đà lớn, máy phễu đỏ, chồng bao đỏ, tường gạch.
 * Nền xi măng (từ y=450, tức 5/6 chiều cao) do Hero vẽ, chạy hết bề ngang trang.
 */
export default function MillScene({ alt, className }: { alt: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 640 540"
      role="img"
      aria-label={alt}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern id="brick" width="48" height="28" patternUnits="userSpaceOnUse">
          <rect width="48" height="28" fill="#c98566" stroke="none" />
          <path d="M0 1H48M0 15H48M12 1V15M36 15V29" stroke="#dfb196" strokeWidth="2" />
        </pattern>
        <pattern id="ceiling" width="18" height="100" patternUnits="userSpaceOnUse">
          <rect width="18" height="100" fill="#a5a295" stroke="none" />
          <rect width="6" height="100" fill="#8b887c" stroke="none" />
        </pattern>
      </defs>

      {/* Tường gạch, mái tôn, ô sáng */}
      <rect x="30" y="24" width="580" height="426" fill="url(#brick)" stroke="none" />
      <path d="M30 24H610V72L30 104Z" fill="url(#ceiling)" />
      <path d="M58 126L142 121V196H58Z" fill="#f8edc4" />
      <path d="M100 124V196" strokeWidth="2" />

      {/* Kho bao lúa */}
      <path d="M446 214H610V450H446Z" fill="#6b5a49" stroke="none" />
      {sackRows.map((row) => row.xs.map((x) => <LyingSack key={`${x}-${row.y}`} x={x} y={row.y} />))}

      {/* Pa lăng */}
      <path d="M560 28V84M560 118V150Q560 160 552 158" fill="none" strokeWidth="4" />
      <circle cx="560" cy="100" r="18" fill="#dd8a2c" />
      <circle cx="560" cy="100" r="6" fill={IRON} />

      {/* Khung gỗ và hai mặt sàng */}
      <Beam from={[340, 230]} to={[340, 462]} />
      <Beam from={[158, 240]} to={[334, 400]} width={11} />
      <Beam from={[334, 240]} to={[158, 400]} width={11} />
      <path d="M166 282L334 296V322L166 308Z" fill={WOOD_DARK} />
      <path d="M170 281L330 294" stroke="#d9ab45" strokeWidth="6" />
      <path d="M334 338L158 352V378L334 364Z" fill={WOOD_DARK} />
      <path d="M330 336L162 350" stroke="#e9dcb8" strokeWidth="6" />
      <Beam from={[154, 230]} to={[154, 462]} />
      <Beam from={[246, 230]} to={[246, 474]} width={15} />

      {/* Thùng sàng gỗ */}
      <path d="M184 112L346 104V212H184Z" fill={WOOD} />
      <path d="M184 138L346 131M184 186H346" strokeWidth="2" />
      <path d="M200 146L254 143V180H200Z" fill="#4a3a2a" />
      <path d="M268 108V212M306 106V212" strokeWidth="9" />
      <path d="M268 111V209M306 109V209" stroke={WOOD_DARK} strokeWidth="4" />
      <Beam from={[130, 220]} to={[366, 220]} width={14} />

      {/* Ống dẫn từ gầu tải xuống sàng */}
      <path d="M362 236L306 288" strokeWidth="20" />
      <path d="M362 236L306 288" stroke="#7d98a0" strokeWidth="14" />

      {/* Gầu tải hai ống, cao sát mái */}
      <rect x="362" y="58" width="36" height="398" fill={TOWER} />
      <rect x="406" y="58" width="36" height="398" fill={TOWER} />
      <path d="M369 66V210M413 66V210" stroke="#b5beb8" strokeWidth="5" />
      <path d="M398 58H406V456H398Z" fill="#5c4a38" />
      <path d="M352 66V38H452V66Z" fill={WOOD_DARK} />
      <Beam from={[350, 206]} to={[456, 206]} width={10} />
      <Beam from={[350, 318]} to={[456, 318]} width={10} />
      <TetPaper x={380} y={258} r={14} />
      <TetPaper x={380} y={344} />
      <TetPaper x={380} y={366} />
      <TetPaper x={380} y={388} />

      {/* Giấy đỏ và bao gạo treo trên cột giữa */}
      <TetPaper x={246} y={252} r={7} />
      <TetPaper x={246} y={270} r={7} />
      <path d="M224 318Q246 308 270 318L274 384Q248 392 220 384Z" fill="#f4efe2" />
      <circle cx="247" cy="352" r="13" fill="none" stroke="#2b5a48" />
      <path d="M247 360V346M247 353Q240 352 240 346M247 353Q254 352 254 346" stroke="#2b5a48" strokeWidth="2" />

      {/* Bánh đà, dây curoa */}
      <path d="M282 402L294 250M358 408L322 252" strokeWidth="4" />
      <circle cx="308" cy="252" r="15" fill={IRON} />
      <g className="flywheel">
        <circle cx="320" cy="430" r="46" fill="#5a554c" />
        <circle cx="320" cy="430" r="35" fill="#d8cdb4" />
        <path d="M320 430V395M320 430L353 419M320 430L341 458M320 430L299 458M320 430L287 419" strokeWidth="13" />
        <path d="M320 430V395M320 430L353 419M320 430L341 458M320 430L299 458M320 430L287 419" stroke="#a5a295" strokeWidth="7" />
        <circle cx="320" cy="430" r="10" fill="#a5a295" />
      </g>

      {/* Máy bên phải, trên bệ xi măng, phễu gỗ */}
      <path d="M440 338L506 368L498 386L440 360Z" fill={WOOD} />
      <path d="M462 446H604V492H462Z" fill="#cfc7b2" />
      <path d="M478 446V432H588V446Z" fill={WOOD_DARK} />
      <rect x="484" y="394" width="98" height="42" rx="16" fill={IRON} />
      <path d="M508 394V436M558 394V436" strokeWidth="2" />
      <circle cx="582" cy="415" r="15" fill="#5a554c" />
      <circle cx="582" cy="415" r="5" fill="#a5a295" />
      <path d="M468 352H594L564 396H506Z" fill={WOOD} />
      <path d="M476 352Q530 330 586 352Z" fill="#d9ab45" />

      {/* Máy phễu đỏ bên trái */}
      <path d="M54 446V478M130 446V478" strokeWidth="10" />
      <path d="M46 370H138V450H46Z" fill={IRON} />
      <path d="M58 384H98V410H58Z" fill="#958876" strokeWidth="2" />
      <path d="M58 424H100M58 434H100" strokeWidth="2" />
      <circle cx="118" cy="392" r="13" fill="#5a554c" />
      <path d="M118 392L136 376" strokeWidth="5" />
      <path d="M70 352H114V370H70Z" fill={IRON} />
      <path d="M34 304H150L116 352H68Z" fill={PAINT_RED} />
      <path d="M46 304Q92 280 138 304Z" fill="#d9ab45" />
      <TetPaper x={92} y={328} r={11} />

      {/* Gạo chảy xuống thau đỏ */}
      <path d="M138 414L166 430V446L138 434Z" fill={IRON} />
      <path d="M158 436Q168 446 166 468H178Q180 446 166 428Z" fill="#fbf8ee" strokeWidth="2" />
      <path d="M134 472Q172 444 212 472Z" fill="#fbf8ee" />
      <path d="M122 472H224Q218 500 200 506H146Q128 500 122 472Z" fill="#d1281b" />
      <path d="M120 472H226" stroke="#e8604f" strokeWidth="5" />
      <path d="M112 506H234V526H112Z" fill={WOOD} />

      {/* Bóng đèn */}
      <path d="M176 28V92" strokeWidth="2.5" />
      <path d="M169 92H183V104H169Z" fill={IRON} />
      <path d="M169 104Q158 118 164 130Q176 142 188 130Q194 118 183 104Z" fill="#fff6d2" />

      {/* Cột và đà gỗ của trại */}
      <g fill="#6d4a2c">
        <rect x="24" y="14" width="16" height="442" />
        <rect x="600" y="14" width="16" height="442" />
        <rect x="10" y="4" width="620" height="24" />
      </g>
    </svg>
  )
}
