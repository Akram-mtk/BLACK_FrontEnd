import { Link } from "react-router-dom"
import type { Product } from "../types/product"

type Props = {
  product: Product
}

function ProductCard({ product }: Props) {
  return (
    <div className="group rounded-2xl border border-purple-900/20 bg-linear-to-b from-[#160030] to-[#0d001f] flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-[0_16px_48px_rgba(120,50,200,0.25)] cursor-pointer">

      {/* IMAGE AREA */}
      <div className="relative flex justify-center items-center h-44 px-5 pt-6 pb-3">
        {/* Glow */}
        <div className="absolute w-24 h-24 rounded-full bg-purple-500/20 blur-2xl pointer-events-none" />

        {/* Category tag */}
        <span className="absolute top-3 left-3 z-10 text-[10px] tracking-widest bg-violet-700/90 text-white px-2.5 py-1 rounded-md" style={{ fontFamily: "Orbitron, sans-serif" }}>
          {product.category.toUpperCase()}
        </span>

        {/* Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="relative z-10 max-h-32 object-contain transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]"
        />
      </div>

      {/* Divider */}
      <div className="h-px mx-4 bg-linear-to-r from-transparent via-purple-500/30 to-transparent" />

      {/* INFO */}
      <div className="flex flex-col flex-1 px-5 pt-4 pb-5 gap-1.5">
        <h3 className="text-white text-[15px] font-semibold truncate" style={{ fontFamily: "Orbitron, sans-serif" }}>
          {product.name}
        </h3>

        <p className="text-white/40 text-[13px] leading-relaxed line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-white font-bold text-lg" style={{ fontFamily: "Orbitron, sans-serif" }}>
              ${product.price.toLocaleString()}
            </span>

            <Link
              to={`/product/${product.id}`}
              className="text-[11px] text-purple-300 border border-purple-500/40 px-3 py-1.5 rounded-lg no-underline tracking-wider hover:border-purple-400/70 transition-colors"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              VIEW →
            </Link>
          </div>

          {/* Add to cart */}
          <button className="w-full bg-linear-to-r from-violet-700 to-purple-600 hover:opacity-80 text-white py-2.5 rounded-xl text-[11px] font-semibold tracking-widest transition-opacity border-0 cursor-pointer" style={{ fontFamily: "Orbitron, sans-serif" }}>
            ADD TO CART
          </button>
        </div>
      </div>

    </div>
  )
}

export default ProductCard