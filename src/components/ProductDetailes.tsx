import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { api } from "../services/api"

type Product = {
  id: number
  name: string
  price: number
  description: string
  category: string
  images: string[]
}

function ProductDetailes() {
  const { id } = useParams()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/id/${id}`) // 👈 adjust to your backend
        setProduct(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) return (
    <div
      className="flex items-center justify-center py-32 text-purple-400/70 text-xs tracking-[4px]"
      style={{ fontFamily: "Orbitron, sans-serif" }}
    >
      LOADING...
    </div>
  )

  if (!product) return (
    <div
      className="flex items-center justify-center py-32 text-white/40 text-xs tracking-[4px]"
      style={{ fontFamily: "Orbitron, sans-serif" }}
    >
      PRODUCT NOT FOUND
    </div>
  )

  return (
    <div className="max-w-4xl">

      {/* Back link */}
      <Link
        to="/"
        className="inline-block mb-8 text-purple-400/70 no-underline text-[11px] tracking-[2px] hover:text-purple-300 transition-colors"
        style={{ fontFamily: "Orbitron, sans-serif" }}
      >
        ← BACK
      </Link>

      <div className="grid md:grid-cols-2 gap-10">

        {/* IMAGE SECTION */}
        <div className="flex flex-col gap-4">
          {/* Main image */}
          <div className="relative flex items-center justify-center rounded-2xl border border-purple-900/25 bg-gradient-to-b from-[#160030] to-[#0d001f] p-10 min-h-[300px] overflow-hidden">
            <div className="absolute w-48 h-48 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />
            <img
              src={product.images?.[activeImg]}
              alt={product.name}
              className="relative z-10 max-h-56 object-contain drop-shadow-[0_0_30px_rgba(168,85,247,0.35)] transition-opacity duration-200"
            />
          </div>

          {/* Thumbnails */}
          {product.images?.length > 1 && (
            <div className="flex gap-3 flex-wrap">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImg(index)}
                  className={`w-[68px] h-[68px] rounded-xl p-2 flex items-center justify-center transition-all border-0 cursor-pointer bg-gradient-to-b from-[#160030] to-[#0d001f] outline outline-1 ${
                    activeImg === index
                      ? "outline-purple-500/80"
                      : "outline-purple-900/20 hover:outline-purple-700/40"
                  }`}
                >
                  <img src={img} className="max-w-full max-h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* PRODUCT INFO */}
        <div className="flex flex-col gap-5">
          {/* Category badge */}
          <span
            className="inline-block bg-purple-500/15 text-purple-300 text-[11px] tracking-[2px] px-3 py-1.5 rounded-lg w-fit border border-purple-500/30"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            {product.category.toUpperCase()}
          </span>

          {/* Name */}
          <h1
            className="text-2xl font-bold text-white leading-snug m-0"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            {product.name}
          </h1>

          {/* Price */}
          <div
            className="text-4xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            ${product.price.toLocaleString()}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-purple-500/40 to-transparent" />

          {/* Description */}
          <p className="text-white/60 leading-relaxed text-[15px] m-0">
            {product.description}
          </p>

          {/* Add to cart */}
          <button
            className="mt-2 w-fit bg-gradient-to-r from-violet-700 to-purple-600 hover:opacity-85 text-white font-bold text-xs tracking-[3px] px-8 py-4 rounded-xl border-0 cursor-pointer transition-all hover:-translate-y-0.5 shadow-[0_8px_32px_rgba(124,58,237,0.4)]"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            ADD TO CART
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductDetailes