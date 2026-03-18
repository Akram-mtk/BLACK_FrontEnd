import { useState } from "react"
import { useParams, Link } from "react-router-dom"

function Cart() {
  const { id } = useParams()

  const [form, setForm] = useState({ name: "", email: "", address: "", card: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.address || !form.card) return
    setSubmitted(true)
  }

  const inputClass = "w-full bg-white/5 border border-purple-800/30 rounded-xl py-3 px-4 text-white text-sm outline-none focus:border-purple-500/60 transition-colors placeholder:text-white/30"

  return (
    <div className="min-h-screen bg-[#050008] text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>

      {/* Back nav */}
      <div className="px-8 py-5 border-b border-purple-900/20 bg-[#08001480] backdrop-blur-xl">
        <Link
          to="/"
          className="text-purple-400/70 no-underline text-[11px] tracking-[2px] hover:text-purple-300 transition-colors"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          ← BACK TO STORE
        </Link>
      </div>

      <div className="max-w-lg mx-auto px-6 py-16">
        {submitted ? (
          <div className="flex flex-col items-center gap-5 pt-10 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-700 to-purple-500 flex items-center justify-center text-4xl">
              ✓
            </div>
            <p className="text-xl text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
              Order Placed!
            </p>
            <p className="text-white/50">
              Thanks {form.name}, your order for Product #{id} is confirmed.
            </p>
            <Link
              to="/"
              className="mt-2 px-7 py-3 bg-gradient-to-r from-violet-700 to-purple-600 rounded-xl text-white no-underline text-xs tracking-widest hover:opacity-85 transition-opacity"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              BACK TO STORE
            </Link>
          </div>
        ) : (
          <>
            {/* Product preview */}
            <div className="flex items-center gap-5 bg-gradient-to-b from-[#160030] to-[#0d001f] border border-purple-900/25 rounded-2xl p-6 mb-8">
              <div className="w-20 h-20 rounded-xl bg-purple-500/10 border border-purple-800/20 flex items-center justify-center shrink-0">
                <img src="/img1.png" width="56" className="object-contain" />
              </div>
              <div>
                <p className="text-white/40 text-[11px] tracking-[2px] mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>PRODUCT</p>
                <h2 className="text-white text-xl font-bold m-0" style={{ fontFamily: "Orbitron, sans-serif" }}>
                  #{id}
                </h2>
              </div>
            </div>

            {/* Checkout form */}
            <div className="bg-gradient-to-b from-[#160030] to-[#0d001f] border border-purple-900/20 rounded-2xl p-8 flex flex-col gap-5">
              <p className="text-purple-400/70 text-[10px] tracking-[3px] m-0" style={{ fontFamily: "Orbitron, sans-serif" }}>
                CHECKOUT
              </p>

              <div className="flex flex-col gap-1.5">
                <label className="text-white/50 text-xs tracking-wide">Full Name</label>
                <input type="text" placeholder="Jane Doe" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className={inputClass} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-white/50 text-xs tracking-wide">Email</label>
                <input type="email" placeholder="jane@example.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className={inputClass} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-white/50 text-xs tracking-wide">Shipping Address</label>
                <input type="text" placeholder="123 Main St, City" value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} className={inputClass} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-white/50 text-xs tracking-wide">Card Number</label>
                <input type="text" placeholder="•••• •••• •••• ••••" value={form.card} onChange={e => setForm(p => ({ ...p, card: e.target.value }))} className={inputClass} />
              </div>

              <button
                onClick={handleSubmit}
                className="mt-2 w-full bg-gradient-to-r from-violet-700 to-purple-500 hover:opacity-85 text-white font-bold text-xs tracking-[3px] py-4 rounded-xl border-0 cursor-pointer transition-opacity shadow-[0_8px_24px_rgba(124,58,237,0.35)]"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                PLACE ORDER →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Cart