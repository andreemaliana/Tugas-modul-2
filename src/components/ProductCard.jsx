import { Link } from 'react-router-dom'
import { useCart } from '../utils/CartContext'

export default function ProductCard({ p }) {
  const { addToCart } = useCart()
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg bg-white flex flex-col">
      <img src={p.img} alt={p.name} className="w-full h-40 object-cover rounded" />
      <h2 className="font-semibold mt-3">{p.name}</h2>
      <p className="text-gray-600">Rp {p.price.toLocaleString()}</p>
      <div className="mt-auto flex gap-2">
        <Link to={`/product/${p.slug}`} state={p} className="text-blue-600 hover:underline">Lihat Detail</Link>
        <button onClick={() => addToCart(p)} className="ml-auto px-3 py-1 bg-blue-500 text-white rounded">Add to Cart</button>
      </div>
    </div>
  )
}
