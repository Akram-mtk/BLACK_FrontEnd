import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import ProductCard from "../components/ProductCard"
import { api } from "../services/api"
import type { Product } from "../types/product"

function Home() {
  const { category } = useParams()

  const [products, setProducts] = useState<Product[]>([])
  // const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // setLoading(true)

        const endpoint = category ? `/products/category/${category}` : "/products/"
        const res = await api.get(endpoint)

        setProducts(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        console.log(products)
        // setLoading(false)
      }
    }

    fetchProducts()
  }, [category]) // 🔥 refetch when category changes

  return (
    <>
      <p className="text-white/35 text-sm mb-6">
        <span className="text-white font-semibold">{products.length}</span> products
        {category && (
          <span className="ml-2 text-purple-400/60">in <span className="text-purple-300">{category}</span></span>
        )}
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}

export default Home