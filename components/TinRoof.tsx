/** Mép mái tôn lượn sóng, chạy ngang hết trang. */
export default function TinRoof() {
  return (
    <svg aria-hidden="true" className="block h-16 w-full sm:h-20" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="tin" width="32" height="80" patternUnits="userSpaceOnUse">
          <path d="M0 0H32V50Q24 64 16 50Q8 36 0 50Z" fill="#9c9a8f" />
          <path d="M3 0H11V42Q7 41 3 46Z" fill="#c3c0b2" />
          <path d="M19 0H29V54Q24 59 19 54Z" fill="#7d7a6f" />
          <path d="M0 50Q8 36 16 50Q24 64 32 50" fill="none" stroke="#33271a" strokeWidth="2.5" />
          <circle cx="7" cy="18" r="2" fill="#5c4a38" />
        </pattern>
        {/* Vài vệt rỉ sét, lặp thưa hơn sóng tôn */}
        <pattern id="rust" width="416" height="80" patternUnits="userSpaceOnUse">
          <path d="M66 0h26v30q-6 12-10 2t-8 4t-8-10z M260 0h40v18q-8 14-14 4t-12 10t-14-8z" fill="#8f4a25" opacity=".45" />
        </pattern>
      </defs>
      <rect width="100%" height="80" fill="url(#tin)" />
      <rect width="100%" height="80" fill="url(#rust)" />
    </svg>
  )
}
