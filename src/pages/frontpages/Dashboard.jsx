import ProductCard from '../../components/ProductCard'
import { products } from '../../utils/data'

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard Produk</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((item) => (
          <ProductCard key={item.id} p={item} />
        ))}
      </div>
    </div>
  )
}
