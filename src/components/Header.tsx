import { Link } from "react-router-dom"

const INSLogo = () => (
  <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0">
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="44" height="44">
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="60%" r="70%">
          <stop offset="0%" stopColor="#3a0068" />
          <stop offset="100%" stopColor="#080010" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill="url(#bgGrad)" />
      <ellipse cx="50" cy="56" rx="46" ry="14" fill="none" stroke="white" strokeWidth="3" strokeOpacity="0.25" transform="rotate(-18 50 56)" />
      <ellipse cx="50" cy="56" rx="44" ry="13" fill="none" stroke="white" strokeWidth="2.5" strokeOpacity="0.15" transform="rotate(12 50 56)" />
      <rect x="22" y="28" width="56" height="36" rx="4" fill="none" stroke="white" strokeWidth="3.5" />
      <rect x="22" y="28" width="56" height="36" rx="4" fill="#2a005a" fillOpacity="0.6" />
      <text x="50" y="52" textAnchor="middle" fill="white" fontSize="14" fontWeight="800" fontFamily="monospace" letterSpacing="2">INS</text>
      <path d="M16 66 Q50 72 84 66 L88 72 Q50 80 12 72 Z" fill="white" fillOpacity="0.9" />
      <path d="M58 20 Q80 10 78 35" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.85" />
      <path d="M62 16 Q88 8 82 40" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
    </svg>
  </div>
)

type HeaderProps = {
  cartCount?: number
  onCartOpen?: () => void
  search?: string
  onSearch?: (val: string) => void
}

function Header({ cartCount = 0, onCartOpen, search = "", onSearch }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 h-[68px] flex items-center justify-between gap-5 px-8 backdrop-blur-xl border-b border-purple-900/30 bg-[#08001480]">

      {/* Logo + Brand */}
      <Link to="/" className="flex items-center gap-3 shrink-0 no-underline">
        <INSLogo />
        <div>
          <div className="font-black text-lg tracking-[3px] text-white leading-none" style={{ fontFamily: "Orbitron, sans-serif" }}>INS</div>
          <div className="text-[10px] tracking-[3px] text-purple-400" style={{ fontFamily: "Orbitron, sans-serif" }}>STORE</div>
        </div>
      </Link>

      {/* Search */}
      {onSearch !== undefined && (
        <div className="flex-1 max-w-md relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60 pointer-events-none">⌕</span>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => onSearch(e.target.value)}
            className="w-full bg-white/5 border border-purple-800/30 rounded-xl py-2.5 pl-9 pr-4 text-white text-sm outline-none focus:border-purple-500/60 transition-colors placeholder:text-white/30"
          />
        </div>
      )}

      {/* Cart button */}
      <button
        onClick={onCartOpen}
        className="relative shrink-0 flex items-center gap-2 bg-gradient-to-br from-violet-800 to-violet-600 text-white font-semibold text-xs tracking-widest px-5 py-2.5 rounded-xl cursor-pointer border-0 hover:opacity-90 transition-opacity"
        style={{ fontFamily: "Orbitron, sans-serif" }}
      >
        🛒 CART
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-purple-500 text-white text-[11px] font-bold flex items-center justify-center animate-pulse">
            {cartCount}
          </span>
        )}
      </button>
    </header>
  )
}

export default Header