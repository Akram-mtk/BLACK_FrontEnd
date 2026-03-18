import { Outlet } from "react-router-dom"
import Categories from "../components/Categories"
import Header from "../components/Header"

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#050008] text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>

      <Header />

      {/* Hero strip */}
      <div className="px-8 py-7 border-b border-purple-900/20 bg-gradient-to-r from-violet-900/10 to-transparent">
        <h1
          className="text-3xl font-black tracking-[4px] bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          NEXT-GEN TECH
        </h1>
        <p className="text-white/40 text-sm tracking-wide mt-1">Premium devices. Orbital deals.</p>
      </div>

      <div className="flex max-w-[1400px] mx-auto">

        <aside className="w-52 shrink-0">
          <Categories />
        </aside>

        <main className="flex-1 px-7 py-7 pb-16">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default MainLayout