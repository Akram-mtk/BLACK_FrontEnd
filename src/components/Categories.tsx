import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { api } from "../services/api"

function Categories() {
  const [categories, setCategories] = useState<string[]>([])
  const { category: activeCategory } = useParams()

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/products/categories")
        setCategories(res.data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchCategories()
  }, [])

  const linkClass = (isActive: boolean) =>
    `block px-4 py-2.5 rounded-xl border transition-all duration-200 no-underline ${
      isActive
        ? "bg-violet-900/40 border-purple-500/50 text-white text-[11px] font-semibold tracking-widest"
        : "bg-transparent border-transparent text-white/40 text-sm hover:text-white/70 hover:bg-white/5"
    }`

  return (
    <div className="px-4 py-7 border-r border-purple-900/20 sticky top-[68px] h-[calc(100vh-68px)] overflow-y-auto">

      <p
        className="text-[10px] tracking-[3px] text-purple-400/70 mb-4 pl-1"
        style={{ fontFamily: "Orbitron, sans-serif" }}
      >
        CATEGORIES
      </p>

      <div className="flex flex-col gap-1">
        <Link to="/" className={linkClass(!activeCategory)}>
          {!activeCategory ? "ALL" : "All"}
        </Link>

        {categories.map(cat => {
          const isActive = activeCategory === cat
          return (
            <Link key={cat} to={`/${cat}`} className={linkClass(isActive)}>
              {isActive ? cat.toUpperCase() : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Link>
          )
        })}
      </div>

      {/* Promo badge */}
      <div className="mt-10 p-4 rounded-xl bg-purple-500/[0.08] border border-purple-500/20">
        <p
          className="text-purple-300 text-[11px] tracking-[1px] mb-1.5"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          FREE SHIPPING
        </p>
        <p className="text-white/40 text-xs">On orders over $500</p>
      </div>
    </div>
  )
}

export default Categories